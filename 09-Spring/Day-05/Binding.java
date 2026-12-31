// Restrict writable form fields
// Allow only title. The suppressed admin field should leave the original value intact.
//DEPS org.springframework:spring-context:6.2.3
import org.springframework.validation.DataBinder;
import org.springframework.beans.MutablePropertyValues;

public class Binding {
    public String title;
    public boolean admin;
    public static void main(String[] args) {
        Binding form = new Binding();
        DataBinder binder = new DataBinder(form);
        binder.initDirectFieldAccess();
        binder.setAllowedFields("title");
        binder.bind(new MutablePropertyValues().add("title","Java").add("admin","true"));
        if (form.admin || !"Java".equals(form.title)) throw new AssertionError();
        System.out.println(binder.getBindingResult().getSuppressedFields()[0]);
    }
}
