// Challenge: Reject empty topics and invalid study durations.
// Run jbang PlanApi.java. @Valid turns constraint violations into HTTP 400 before the handler runs.
//JAVA 17+
//DEPS org.springframework.boot:spring-boot-starter-web:3.4.6
//DEPS org.springframework.boot:spring-boot-starter-validation:3.4.6

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;

// In another terminal try the following, then replace 30 with 0 for HTTP 400:
// curl -i http://localhost:8080/plans -H 'Content-Type: application/json' -d '{"topic":"Java","minutes":30}'
@RestController
@EnableAutoConfiguration
public class PlanApi {
    public record Plan(@NotBlank String topic, @Min(1) @Max(180) int minutes) {}

    @PostMapping("/plans")
    public Plan validate(@Valid @RequestBody Plan plan) {
        return new Plan(plan.topic().strip(), plan.minutes());
    }
    public static void main(String[] args) {
        SpringApplication.run(PlanApi.class, args);
    }
}
