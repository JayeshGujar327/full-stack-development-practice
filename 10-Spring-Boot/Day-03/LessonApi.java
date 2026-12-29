// Challenge: Expose a lesson summary without publishing instructor notes.
// Run jbang LessonApi.java then curl localhost:8081/lessons. Mapping explicitly selects two public fields.
//JAVA 17+
//DEPS org.springframework.boot:spring-boot-starter-web:3.4.6
//DEPS org.springframework.boot:spring-boot-starter-validation:3.4.6

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@EnableAutoConfiguration
public class LessonApi {
    record Lesson(int id, String title, String instructorNotes) {}
    public record Summary(int id, String title) {
        static Summary from(Lesson lesson) {
            return new Summary(lesson.id(), lesson.title());
        }
    }

    @GetMapping("/lessons")
    public List<Summary> lessons() {
        return List.of(new Lesson(1, "Java", "Review OOP"), new Lesson(2, "SQL", "Add quiz"))
            .stream().map(Summary::from).toList();
    }
    public static void main(String[] args) {
        SpringApplication.run(LessonApi.class, "--server.port=8081");
    }
}
