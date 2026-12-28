package practice.injection;
import org.springframework.context.annotation.*;
import org.springframework.stereotype.*;
@Repository class CourseRepository { String find() { return "Java"; } }
@Service class CourseService {
    private final CourseRepository repository;
    CourseService(CourseRepository repository) { this.repository = repository; }
    String result() { return "Found: " + repository.find(); }
}
@Configuration @ComponentScan(basePackageClasses=ComponentDemo.class)
class Config {}
public class ComponentDemo {
    public static void main(String[] args) {
        try (var ctx = new AnnotationConfigApplicationContext(Config.class)) {
            System.out.println(ctx.getBean(CourseService.class).result());
        }
    }
}
