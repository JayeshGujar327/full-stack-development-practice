// Challenge: Render the same records as bullets or numbered lines.
// Run java Report.java on JDK 11+. Each lambda implements the same formatting contract.
public class Report {
    interface Formatter { String line(int number, String topic); }

    static String render(String[] topics, Formatter format) {
        StringBuilder result = new StringBuilder();
        for (int i = 0; i < topics.length; i++) {
            result.append(format.line(i + 1, topics[i])).append("\n");
        }
        return result.toString();
    }
    public static void main(String[] args) {
        String[] topics = {"Java", "SQL"};
        String bullets = render(topics, (n, title) -> "- " + title);
        String numbered = render(topics, (n, title) -> n + ". " + title);
        if (!numbered.equals("1. Java\n2. SQL\n") || !bullets.startsWith("- Java"))
            throw new AssertionError();
        System.out.print(numbered);
    }
}
