const fibonacci = require("./fibonacci");
console.log(fibonacci(3));
test("Fibonacci Sequence", () => {
  expect(fibonacci(4)).toEqual([0, 1, 1, 2]);
  expect(fibonacci(1)).toEqual([0]);
  expect(fibonacci(2)).toEqual([0, 1]);
  expect(fibonacci(7)).toEqual([0, 1, 1, 2, 3, 5, 8]);
  expect(fibonacci(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
});
