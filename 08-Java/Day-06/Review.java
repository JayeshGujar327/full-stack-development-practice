// Run: java Review.java. Block publishing until a draft is checked.
public enum Review {
    DRAFT, CHECKED, PUBLISHED;

    // Listing legal edges avoids relying on enum declaration order.
    boolean allows(Review next) {
        return switch (this) {
            case DRAFT -> next == CHECKED;
            case CHECKED -> next == DRAFT || next == PUBLISHED;
            case PUBLISHED -> false;
        };
    }
    public static void main(String[] args) {
        if (DRAFT.allows(PUBLISHED) || !CHECKED.allows(PUBLISHED)
                || PUBLISHED.allows(DRAFT)) throw new AssertionError();
        System.out.println("Review policy passed");
    }
}
