// Challenge: Use one grading algorithm with different pass marks.
// Run java Scoring.java on JDK 11+. The final method enforces shared range checks.
public class Scoring {
    abstract static class Exam {
        abstract int passMark();
        final boolean passes(int score) {
            if (score < 0 || score > 100) throw new IllegalArgumentException("score");
            return score >= passMark();
        }
    }
    static class Theory extends Exam { int passMark() { return 40; } }
    static class Lab extends Exam { int passMark() { return 50; } }

    public static void main(String[] args) {
        Exam theory = new Theory();
        Exam lab = new Lab();
        if (!theory.passes(40) || lab.passes(40) || !lab.passes(50)) throw new AssertionError();
        System.out.println("40 passes theory only");
    }
}
