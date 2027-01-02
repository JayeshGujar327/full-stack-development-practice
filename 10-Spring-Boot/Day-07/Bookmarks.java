//DEPS org.springframework.boot:spring-boot-starter-web:3.4.6
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.concurrent.ConcurrentHashMap;

@EnableAutoConfiguration
@RestController
public class Bookmarks {
    public static void main(String[] args) {
        SpringApplication.run(Bookmarks.class, args);
    }
    // curl -i -X POST localhost:8080/bookmarks/7 twice. Expect 201 then 409.
    // One atomic set operation avoids a race between checking and adding.
    private final java.util.Set<Long> ids = ConcurrentHashMap.newKeySet();
    @PostMapping("/bookmarks/{id}")
    public ResponseEntity<Void> add(@PathVariable("id") long id) {
        if (id <= 0) return ResponseEntity.badRequest().build();
        return ResponseEntity.status(ids.add(id) ? 201 : 409).build();
    }
}
