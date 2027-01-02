//DEPS org.springframework:spring-jdbc:6.2.8
//DEPS com.h2database:h2:2.3.232
import org.h2.jdbcx.JdbcDataSource;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.DataSourceTransactionManager;
import org.springframework.transaction.support.TransactionTemplate;
import org.springframework.dao.DuplicateKeyException;
public class Rollback {
    public static void main(String[] args) {
        var source = new JdbcDataSource();
        source.setURL("jdbc:h2:mem:topics;DB_CLOSE_DELAY=-1");
        var db = new JdbcTemplate(source);
        db.execute("create table topics (id int primary key, title varchar(40))");
        db.update("insert into topics values (?, ?)", 1, "Java");
        // Both writes must share one transaction. A duplicate cancels the first.
        var tx = new TransactionTemplate(new DataSourceTransactionManager(source));
        try {
            tx.executeWithoutResult(status -> {
                db.update("insert into topics values (2, 'SQL')");
                db.update("insert into topics values (1, 'REST')");
            });
            throw new AssertionError("Expected duplicate");
        } catch (DuplicateKeyException expected) {
            if (db.queryForObject("select count(*) from topics", Integer.class) != 1)
                throw new AssertionError("Partial write");
        }
    }
}
