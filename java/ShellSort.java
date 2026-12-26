import java.util.Arrays;
import java.util.Random;

public final class ShellSort {
    static int[] sort(int[] a) {
        for (int gap = a.length / 2; gap > 0; gap = gap == 2 ? 1 : (int) (gap / 2.2)) {
            for (int i = gap; i < a.length; i++) {
                int value = a[i], j = i;
                for (; j >= gap && a[j - gap] > value; j -= gap) a[j] = a[j - gap];
                a[j] = value;
            }
        }
        return a;
    }

    public static void main(String[] args) {
        Random random = new Random(42);
        for (int size = 0; size < 500; size++) {
            int[] sample = random.ints(size, -99, 100).toArray();
            int[] expected = sample.clone();
            Arrays.sort(expected);
            if (!Arrays.equals(sort(sample), expected)) throw new AssertionError("size " + size);
        }
        System.out.println("Java: 500 randomized cases passed");
    }
}
