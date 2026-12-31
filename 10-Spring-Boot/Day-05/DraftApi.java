// Detect duplicate draft submissions
// Run curl -i -X POST localhost:8080/drafts/1 twice. Atomic insertion yields 201 then 409 until restart.
//DEPS org.springframework.boot:spring-boot-starter-web:3.4.3
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

@EnableAutoConfiguration
@RestController
public class DraftApi {
    private final java.util.Set<Long> ids = java.util.concurrent.ConcurrentHashMap.newKeySet();
    @PostMapping("/drafts/{id}")
    ResponseEntity<String> save(@PathVariable("id") long id) {
        return ids.add(id) ? ResponseEntity.status(201).body("Saved")
                           : ResponseEntity.status(409).body("Duplicate");
    }
    public static void main(String[] args) {
        SpringApplication.run(DraftApi.class, args);
    }
}
