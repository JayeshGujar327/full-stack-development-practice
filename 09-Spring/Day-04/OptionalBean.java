//JAVA 17+
//DEPS org.springframework:spring-context:6.2.7
// Run with jbang OptionalBean.java
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
public class OptionalBean {
    record Greeting(String text) {}
    public static void main(String[] args) {
        // ObjectProvider defers resolution. Only build the default if no bean exists.
        for (boolean custom : new boolean[]{false,true}) {
            try (var ctx = new AnnotationConfigApplicationContext()) {
                if (custom) ctx.registerBean(Greeting.class, () -> new Greeting("Welcome"));
                ctx.refresh();
                var greeting = ctx.getBeanProvider(Greeting.class)
                    .getIfAvailable(() -> new Greeting("Hello"));
                System.out.println(greeting.text()); // Hello then Welcome
            }
        }
    }
}
