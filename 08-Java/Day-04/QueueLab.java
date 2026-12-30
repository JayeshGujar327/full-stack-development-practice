// Give each lesson one minute per turn. Only unfinished work rejoins the tail.
import java.util.*;
class QueueLab {
    record Job(String topic, int minutes) {}
    public static void main(String[] args) {
        var q = new ArrayDeque<>(List.of(new Job("Java", 2), new Job("SQL", 1)));
        var trace = new ArrayList<String>();
        while (!q.isEmpty()) {
            Job j = q.removeFirst();
            trace.add(j.topic());
            if (j.minutes() > 1) q.addLast(new Job(j.topic(), j.minutes()-1));
        }
        if (!trace.equals(List.of("Java","SQL","Java"))) throw new AssertionError(trace);
        System.out.println(trace);
    }
}
