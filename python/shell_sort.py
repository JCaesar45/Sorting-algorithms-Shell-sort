import random


def shell_sort(items: list) -> list:
    gap = len(items) // 2
    while gap:
        for i in range(gap, len(items)):
            value, j = items[i], i
            while j >= gap and items[j - gap] > value:
                items[j] = items[j - gap]
                j -= gap
            items[j] = value
        gap = 1 if gap == 2 else int(gap / 2.2)
    return items


if __name__ == "__main__":
    for size in range(500):
        sample = [random.randint(-99, 99) for _ in range(size)]
        assert shell_sort(sample[:]) == sorted(sample)
    print("Python: 500 randomized cases passed")
