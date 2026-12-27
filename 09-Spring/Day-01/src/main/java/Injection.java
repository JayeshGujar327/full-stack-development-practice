import org.springframework.context.annotation.*;
@Configuration class Injection{record Service(String message){} @Bean Service service(){return new Service("Injected");}@Bean Runnable runner(Service s){return ()->System.out.println(s.message());}public static void main(String[] a){try(var c=new AnnotationConfigApplicationContext(Injection.class)){c.getBean(Runnable.class).run();}}}
