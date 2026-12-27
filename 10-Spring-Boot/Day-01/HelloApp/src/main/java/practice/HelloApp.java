package practice;
import org.springframework.boot.*;import org.springframework.boot.autoconfigure.*;import org.springframework.web.bind.annotation.*;
@SpringBootApplication @RestController public class HelloApp{@GetMapping("/hello") String hello(){return "Hello";}public static void main(String[] a){SpringApplication.run(HelloApp.class,a);}}
