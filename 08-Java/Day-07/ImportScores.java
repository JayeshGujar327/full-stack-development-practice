import java.util.*;
class ImportScores {
    public static void main(String[] args) {
        var accepted = new ArrayList<Integer>();
        var rejected = new ArrayList<String>();
        // Catch only conversion failures and continue with the next row.
        for (String row : List.of(" 12", "x", "101", "0")) {
            try {
                int score = Integer.parseInt(row.strip());
                if (score < 0 || score > 100) rejected.add(row);
                else accepted.add(score);
            } catch (NumberFormatException e) {
                rejected.add(row);
            }
        }
        if (!accepted.equals(List.of(12, 0)) || !rejected.equals(List.of("x","101")))
            throw new AssertionError();
    }
}
