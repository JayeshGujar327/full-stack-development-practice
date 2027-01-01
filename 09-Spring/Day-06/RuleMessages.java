//DEPS org.springframework:spring-context:6.2.6
// jbang RuleMessages.java. Keep display text out of the validation rule.
import java.util.Locale;
import org.springframework.context.support.StaticMessageSource;

public class RuleMessages {
    public static void main(String[] args) {
        var source = new StaticMessageSource();
        source.addMessage("limit", Locale.ENGLISH, "Choose up to {0} topics");
        source.addMessage("limit", Locale.FRENCH, "Choisissez au maximum {0} sujets");
        // The same argument fills the placeholder in both translations.
        for (var language : new Locale[]{Locale.ENGLISH, Locale.FRENCH}) {
            String result = source.getMessage("limit", new Object[]{3}, language);
            if (!result.contains("3")) throw new AssertionError();
            System.out.println(result);
        }
    }
}
