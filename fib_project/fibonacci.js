// convert to array
function fibonacci(a) {
  function recFib(num) {
    if (num === 0) {
      return 0;
    }
    if (num === 1) {
      return 1;
    }
    return recFib(num - 1) + recFib(num - 2);
  }
  const array = [];
  for (let i = 0; i < a; i++) {
    array.push(recFib(i));
  }
  return array;
}

module.exports = fibonacci;
