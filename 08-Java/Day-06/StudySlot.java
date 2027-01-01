// Run: java StudySlot.java. Make invalid slots impossible to construct.
public record StudySlot(int start, int end) {
    // Compact constructors validate before Java assigns the fields.
    public StudySlot {
        if (start < 0 || end > 1440 || start >= end)
            throw new IllegalArgumentException("Expected a positive slot within a day");
    }
    int duration() { return end - start; }

    public static void main(String[] args) {
        if (new StudySlot(1430, 1440).duration() != 10) throw new AssertionError();
        try {
            new StudySlot(90, 90);
            throw new AssertionError("Empty slot accepted");
        } catch (IllegalArgumentException expected) {
            System.out.println(expected.getMessage());
        }
    }
}
