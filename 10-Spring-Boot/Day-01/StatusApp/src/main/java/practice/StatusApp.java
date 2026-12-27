package practice;
import org.springframework.boot.*;import org.springframework.boot.autoconfigure.*;import org.springframework.web.bind.annotation.*;import java.util.Map;
@SpringBootApplication @RestController public class StatusApp{@GetMapping("/status") Map<String,String> status(){return Map.of("status","UP");}public static void main(String[] a){SpringApplication.run(StatusApp.class,a);}}
