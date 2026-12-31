// Convert form text to a duration
// Register one typed converter so the service can reuse the parsing rule.
//DEPS org.springframework:spring-context:6.2.3
import org.springframework.core.convert.support.DefaultConversionService;
import java.time.Duration;

public class DurationLab {
    public static void main(String[] args) {
        var service = new DefaultConversionService();
        service.addConverter(String.class, Duration.class,
            s -> Duration.ofMinutes(Long.parseLong(s.trim())));
        var duration = service.convert(" 15 ", Duration.class);
        if (duration.toSeconds() != 900) throw new AssertionError();
        System.out.println(duration);
    }
}
