const pascal = function (length) {
  //base case will be if the triangle hits length
  const array = [1];
  if (length === 1) {
    return array;
  }
  //recursion will be to add left and right together
  const prevPascal = pascal(length - 1);
  // now we have to calculate
  prevPascal.forEach((left, i) => {
    let right = 0;
    if (i + 1 < prevPascal.length) {
      right = prevPascal[i + 1];
    }
    array.push(left + right);
  });
  return array;
};

// Do not edit below this line
module.exports = pascal;
