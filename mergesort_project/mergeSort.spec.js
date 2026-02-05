const mergeSort = require("./mergeSort");
test("Merges accordingly", () => {
  expect(mergeSort([3, 2, 1])).toEqual([1, 2, 3]);
  expect(mergeSort([2, 1, 3])).toEqual([1, 2, 3]);
});

test.skip("Test base cases", () => {
  expect(mergeSort([1])).toEqual([1]);
  expect(mergeSort([])).toEqual([]);
});
