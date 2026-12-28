package practice;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@SpringBootApplication @RestController public class ConfigApp {
    private final String greeting;
    public ConfigApp(@Value("${practice.greeting}") String greeting){this.greeting=greeting;}
    @GetMapping("/greet") public Map<String,String> greet(){return Map.of("message",greeting);}
    public static void main(String[] args){SpringApplication.run(ConfigApp.class,args);}
}
