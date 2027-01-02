//DEPS org.springframework.boot:spring-boot-starter-web:3.4.6
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.concurrent.ConcurrentHashMap;

@EnableAutoConfiguration
@RestController
public class Outage {
    public static void main(String[] args) {
        SpringApplication.run(Outage.class, args);
    }
    // curl -i 'localhost:8080/notes?offline=true' then omit the query for HTTP 200.
    // Simulate a repository outage. An empty result would hide the failure.
    @GetMapping("/notes")
    public ResponseEntity<String> notes(@RequestParam(name="offline", defaultValue="false") boolean offline) {
        if (offline) return ResponseEntity.status(503).header("Retry-After", "10").body("Try later");
        return ResponseEntity.ok("Java notes");
    }
}
