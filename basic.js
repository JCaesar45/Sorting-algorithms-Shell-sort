function shellSort(arr) {
  let gap = Math.floor(arr.length / 2);

  while (gap > 0) {
    // Insertion sort on elements that are `gap` apart
    for (let i = gap; i < arr.length; i++) {
      const current = arr[i];
      let j = i;

      while (j >= gap && arr[j - gap] > current) {
        arr[j] = arr[j - gap]; // shift the larger element right
        j -= gap;
      }

      arr[j] = current;
    }

    // Shrink the gap by about 2.2, making sure we finish with 1
    gap = gap === 2 ? 1 : Math.floor(gap / 2.2);
  }

  return arr;
}
