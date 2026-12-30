// Merge repeated scores and print topics alphabetically.
// TreeMap sorts the keys and merge applies max only for an existing key.
import java.util.*;
class Best {
    public static void main(String[] args) {
        var best = new TreeMap<String,Integer>();
        for (String row : List.of("SQL:75","Java:88","SQL:60","Java:92")) {
            String[] pair = row.split(":");
            best.merge(pair[0], Integer.parseInt(pair[1]), Math::max);
        }
        if (!best.toString().equals("{Java=92, SQL=75}")) throw new AssertionError(best);
        System.out.println(best);
    }
}
