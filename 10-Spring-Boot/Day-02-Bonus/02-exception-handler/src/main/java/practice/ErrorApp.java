package practice;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@SpringBootApplication @RestController public class ErrorApp {
    @GetMapping("/items/{id}") public Map<String,Object> find(@PathVariable("id") int id){if(id!=1)throw new MissingItem("Item not found");return Map.of("id",1,"name","Notebook");}
    public static void main(String[] args){SpringApplication.run(ErrorApp.class,args);}
}
class MissingItem extends RuntimeException {MissingItem(String message){super(message);}}
@RestControllerAdvice class ApiErrors {
    @ExceptionHandler(MissingItem.class) ResponseEntity<Map<String,String>> handle(MissingItem e){return ResponseEntity.status(404).body(Map.of("error",e.getMessage()));}
}
