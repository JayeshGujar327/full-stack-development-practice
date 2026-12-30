//JAVA 17+
//DEPS org.springframework.boot:spring-boot-starter-web:3.4.6
// Run jbang ResourceApi.java
import java.util.*;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
@EnableAutoConfiguration
@RestController
public class ResourceApi {
    public static void main(String[] args) {
        SpringApplication.run(ResourceApi.class, "--server.address=127.0.0.1");
    }
    // curl -i -X POST localhost:8080/notes -H 'Content-Type: text/plain' -d Java
    // Follow Location with GET. Each UUID addresses one in-memory note until restart.
    private final Map<UUID,String> notes = new java.util.concurrent.ConcurrentHashMap<>();
    @PostMapping(value="/notes", consumes="text/plain")
    public ResponseEntity<Void> create(@RequestBody String text) {
        if (text.isBlank()) return ResponseEntity.badRequest().build();
        UUID id = UUID.randomUUID();
        notes.put(id,text);
        return ResponseEntity.created(java.net.URI.create("/notes/"+id)).build();
    }
    @GetMapping("/notes/{id}")
    public ResponseEntity<String> fetch(@PathVariable("id") UUID id) {
        return ResponseEntity.ofNullable(notes.get(id));
    }
}
