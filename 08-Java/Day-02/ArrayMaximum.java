public class ArrayMaximum {
    public static int maximum(int[] values) {
        if (values == null || values.length == 0) throw new IllegalArgumentException("Empty array");
        int max = values[0];
        for (int value : values) if (value > max) max = value;
        return max;
    }
    public static void main(String[] args) {
        System.out.println("Maximum: " + maximum(new int[]{-5, -2, -9}));
    }
}
