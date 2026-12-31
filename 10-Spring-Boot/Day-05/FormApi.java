// Report a blank form title
// Run curl -i -d 'title=' localhost:8080/check then try title=Java. A blank title returns 422.
//DEPS org.springframework.boot:spring-boot-starter-web:3.4.3
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

@EnableAutoConfiguration
@RestController
public class FormApi {
    @PostMapping(value="/check", consumes="application/x-www-form-urlencoded")
    ResponseEntity<?> check(@RequestParam("title") String title) {
        if (title.isBlank()) return ResponseEntity.status(422).body(java.util.Map.of("title","Required"));
        return ResponseEntity.ok(title.strip());
    }
    public static void main(String[] args) {
        SpringApplication.run(FormApi.class, args);
    }
}
