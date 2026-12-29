// Challenge: Normalize whitespace before generating a slug.
// Run jbang Pipeline.java. Spring injects all matching beans by @Order, producing spring-boot.
//JAVA 17+
//DEPS org.springframework:spring-context:6.2.8

import org.springframework.context.annotation.*;
import org.springframework.core.annotation.Order;
import java.util.List;
import java.util.Locale;

@Configuration(proxyBeanMethods = false)
public class Pipeline {
    interface Step { String apply(String value); }
    record Slugger(List<Step> steps) {
        String slug(String input) {
            for (Step step : steps) input = step.apply(input);
            return input;
        }
    }
    @Bean @Order(2) Step hyphenate() { return s -> s.replaceAll("\\s+", "-"); }
    @Bean @Order(1) Step normalize() { return s -> s.strip().toLowerCase(Locale.ROOT); }
    @Bean Slugger slugger(List<Step> steps) { return new Slugger(steps); }

    public static void main(String[] args) {
        try (var context = new AnnotationConfigApplicationContext(Pipeline.class)) {
            String value = context.getBean(Slugger.class).slug("  Spring   Boot  ");
            if (!value.equals("spring-boot")) throw new AssertionError(value);
            System.out.println(value);
        }
    }
}
