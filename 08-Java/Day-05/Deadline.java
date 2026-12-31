// Reject impossible dates
// ISO parsing checks leap years. Catch only date errors so unrelated failures surface.
import java.time.LocalDate;
import java.time.format.DateTimeParseException;

class Deadline {
    static boolean valid(String value) {
        try {
            LocalDate.parse(value);
            return true;
        } catch (DateTimeParseException ex) {
            return false;
        }
    }
    public static void main(String[] args) {
        if (valid("2027-02-29") || !valid("2028-02-29")) throw new AssertionError();
        System.out.println("Leap year checks passed");
    }
}
