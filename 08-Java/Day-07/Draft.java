import java.nio.file.*;
class Draft {
    public static void main(String[] args) throws Exception {
        // Resource cleanup belongs in finally even when the comparison fails.
        Path file = Files.createTempFile("draft", ".txt");
        String note = "पुणे\nJava → SQL";
        try {
            Files.writeString(file, note);
            if (!note.equals(Files.readString(file))) throw new AssertionError();
        } finally {
            Files.deleteIfExists(file);
        }
    }
}
