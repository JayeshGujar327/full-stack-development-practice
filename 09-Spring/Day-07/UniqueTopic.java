//DEPS org.springframework:spring-jdbc:6.2.8
//DEPS com.h2database:h2:2.3.232
import org.h2.jdbcx.JdbcDataSource;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.DataSourceTransactionManager;
import org.springframework.transaction.support.TransactionTemplate;
import org.springframework.dao.DuplicateKeyException;
public class UniqueTopic {
    public static void main(String[] args) {
        var source = new JdbcDataSource();
        source.setURL("jdbc:h2:mem:topics;DB_CLOSE_DELAY=-1");
        var db = new JdbcTemplate(source);
        db.execute("create table topics (id int primary key, title varchar(40))");
        db.update("insert into topics values (?, ?)", 1, "Java");
        // Rely on the unique key instead of racing a separate existence check.
        try {
            db.update("insert into topics values (?, ?)", 1, "CSS");
            throw new AssertionError("Expected duplicate");
        } catch (DuplicateKeyException expected) {
            String title = db.queryForObject("select title from topics where id=?", String.class, 1);
            if (!"Java".equals(title)) throw new AssertionError();
        }
    }
}
