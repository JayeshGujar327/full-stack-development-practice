import org.springframework.context.annotation.*;
@Configuration class Beans{@Bean String greeting(){return "Hello Spring";}public static void main(String[] a){try(var c=new AnnotationConfigApplicationContext(Beans.class)){System.out.println(c.getBean(String.class));}}}
