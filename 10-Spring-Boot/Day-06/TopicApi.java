//DEPS org.springframework.boot:spring-boot-starter-web:3.4.5
// Run: jbang TopicApi.java (Java 17+). Stop before running the other app.
package practice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.web.bind.annotation.*;

@EnableAutoConfiguration
@RestController
public class TopicApi {
    public static void main(String[] args) {
        SpringApplication.run(TopicApi.class, "--server.address=127.0.0.1");
    }
    // curl -i -d '{"name":"Java"}' http://127.0.0.1:8080/topic
    // Expect 415. Repeat with -H 'Content-Type: application/json' for 200.
    record Topic(String name) {}

    // consumes checks the request type before JSON binding happens.
    @PostMapping(path="/topic", consumes="application/json")
    Topic normalize(@RequestBody Topic body) {
        if (body.name() == null || body.name().isBlank())
            throw new org.springframework.web.server.ResponseStatusException(
                org.springframework.http.HttpStatus.BAD_REQUEST);
        return new Topic(body.name().trim().toUpperCase(java.util.Locale.ROOT));
    }
}
