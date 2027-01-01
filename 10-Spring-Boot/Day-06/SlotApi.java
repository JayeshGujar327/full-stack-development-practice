//DEPS org.springframework.boot:spring-boot-starter-web:3.4.5
// Run: jbang SlotApi.java (Java 17+). Stop before running the other app.
package practice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.web.bind.annotation.*;

@EnableAutoConfiguration
@RestController
public class SlotApi {
    public static void main(String[] args) {
        SpringApplication.run(SlotApi.class, "--server.address=127.0.0.1");
    }
    // curl -i 'http://127.0.0.1:8080/duration?start=8&end=7'
    // Change end to 12 for HTTP 200 with body 4.
    static class InvalidSlot extends RuntimeException {}

    @GetMapping("/duration")
    int duration(@RequestParam("start") int start, @RequestParam("end") int end) {
        if (start < 0 || end > 1440 || end <= start) throw new InvalidSlot();
        return end - start;
    }

    // Only domain failures use 422. Malformed integers still get 400.
    @ExceptionHandler(InvalidSlot.class)
    @ResponseStatus(org.springframework.http.HttpStatus.UNPROCESSABLE_ENTITY)
    String explain() { return "Choose an ordered interval within one day"; }
}
