//JAVA 17+
//DEPS org.springframework:spring-context:6.2.7
// Run with jbang Events.java
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
public class Events {
    record Completed(String topic) {}
    static class Listener {
        @org.springframework.context.event.EventListener
        public void receive(Completed event) {
            System.out.println("Completed " + event.topic());
        }
    }
    public static void main(String[] args) {
        // Register before refresh so Spring discovers the listener. Expect Completed Java.
        try (var ctx = new AnnotationConfigApplicationContext(Listener.class)) {
            ctx.publishEvent(new Completed("Java"));
        }
    }
}
