// Round-trip a saved attempt
// Close the writer before reading. A temporary file keeps the exercise away from real records.
import java.nio.file.*;
import java.util.*;
import java.io.*;

class Attempts {
    public static void main(String[] args) throws IOException {
        Path path = Files.createTempFile("attempt", ".properties");
        try {
            Properties saved = new Properties();
            saved.setProperty("Spring Boot", "92");
            try (Writer w = Files.newBufferedWriter(path)) {
                saved.store(w, "Practice");
            }
            Properties loaded = new Properties();
            try (Reader r = Files.newBufferedReader(path)) {
                loaded.load(r);
            }
            if (!saved.equals(loaded)) throw new AssertionError();
            System.out.println(loaded);
        } finally {
            Files.deleteIfExists(path);
        }
    }
}
