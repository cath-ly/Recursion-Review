const mergeSort = require("./mergeSort");
test("Merges accordingly", () => {
  expect(mergeSort([3, 2, 1], 0, 2)).toEqual([1, 2, 3]);
  expect(mergeSort([2, 1, 3], 0, 2)).toEqual([1, 2, 3]);
});

test("Test base cases", () => {
  expect(mergeSort([1], 0, 0)).toEqual([1]);
  expect(mergeSort([])).toEqual([]);
});
