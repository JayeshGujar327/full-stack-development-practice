//DEPS org.springframework:spring-context:6.2.6
// jbang SlotValidator.java. Reject an end time before the start.
import org.springframework.validation.*;

public class SlotValidator implements Validator {
    public record Slot(int start, int end) {}
    public boolean supports(Class<?> type) { return type == Slot.class; }
    public void validate(Object target, Errors errors) {
        Slot slot = (Slot) target;
        // A field error lets a form display the rule beside the fix.
        if (slot.end() <= slot.start())
            errors.rejectValue("end", "slot.order", "End must follow start");
    }
    public static void main(String[] args) {
        var validator = new SlotValidator();
        var invalid = validator.validateObject(new Slot(10, 9));
        if (!invalid.hasFieldErrors("end") ||
            validator.validateObject(new Slot(10, 11)).hasErrors()) throw new AssertionError();
        System.out.println(invalid.getFieldError("end").getCode());
    }
}
