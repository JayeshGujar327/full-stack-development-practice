package practice;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.Map;
@RestController public class CourseController {
    @GetMapping("/courses") public ResponseEntity<?> courses(@RequestParam(name="page",defaultValue="0") int page, @RequestParam(name="size",defaultValue="10") int size) {
        if (page < 0 || size < 1 || size > 100) return ResponseEntity.badRequest().body(Map.of("error","Invalid pagination"));
        return ResponseEntity.ok(Map.of("page", page, "size", size));
    }
}
