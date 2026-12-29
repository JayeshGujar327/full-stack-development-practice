// Challenge: Trace initialization, use and cleanup of a managed resource.
// Run jbang Lifecycle.java. Closing the context invokes the destroy method.
//JAVA 17+
//DEPS org.springframework:spring-context:6.2.8

import org.springframework.context.annotation.*;

@Configuration(proxyBeanMethods = false)
public class Lifecycle {
    public static class Cache {
        private boolean ready;
        public void open() { ready = true; System.out.println("opened"); }
        public void close() { ready = false; System.out.println("closed"); }
        public String read() {
            if (!ready) throw new IllegalStateException("closed");
            return "cached lesson";
        }
    }

    @Bean(initMethod = "open", destroyMethod = "close")
    Cache cache() { return new Cache(); }

    public static void main(String[] args) {
        try (var context = new AnnotationConfigApplicationContext(Lifecycle.class)) {
            System.out.println(context.getBean(Cache.class).read());
        }
    }
}
