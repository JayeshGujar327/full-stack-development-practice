package practice;
import org.springframework.web.bind.annotation.*;
@RestController public class GreetingController {
    record Greeting(String message) {}
    @GetMapping("/hello/{name}") public Greeting hello(@PathVariable("name") String name) { return new Greeting("Hello " + name); }
}
