package practice.scope;
import org.springframework.context.annotation.*;
public class ScopeDemo {
    @Configuration static class Config {
        @Bean Object shared() { return new Object(); }
        @Bean @Scope("prototype") Object fresh() { return new Object(); }
    }
    public static void main(String[] args) {
        try (var ctx = new AnnotationConfigApplicationContext(Config.class)) {
            System.out.println(ctx.getBean("shared") == ctx.getBean("shared"));
            System.out.println(ctx.getBean("fresh") == ctx.getBean("fresh"));
        }
    }
}
