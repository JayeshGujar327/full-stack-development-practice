//JAVA 17+
//DEPS org.springframework.boot:spring-boot-starter-web:3.4.6
// Run jbang HeaderApi.java
import java.util.*;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
@EnableAutoConfiguration
@RestController
public class HeaderApi {
    public static void main(String[] args) {
        SpringApplication.run(HeaderApi.class, "--server.address=127.0.0.1");
    }
    // curl -H 'X-Mode: quiz' localhost:8080/mode
    // Missing headers get a default. Unknown values are rejected.
    @GetMapping("/mode")
    public ResponseEntity<String> mode(@RequestHeader(value="X-Mode", defaultValue="study") String mode) {
        return switch(mode) {
            case "study", "quiz" -> ResponseEntity.ok(mode);
            default -> ResponseEntity.badRequest().body("Use study or quiz");
        };
    }
}
