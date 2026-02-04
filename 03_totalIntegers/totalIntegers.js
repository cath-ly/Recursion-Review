const totalIntegers = function (arrayObj) {
  //base case is if nothing else to dive in, how do i keep count of totalInts
  let count = 0;
  if (!arrayObj || typeof arrayObj !== "object") {
    return;
  }
  //recursive case go into the next element/obj, also add a count to counter if true
  const elements = Object.values(arrayObj);
  for (const element of elements) {
    if (Number.isInteger(element)) {
      count = count + 1;
    } else if (element && typeof element === "object") {
      count = count + totalIntegers(element);
    }
  }
  return count;
};

// Do not edit below this line
module.exports = totalIntegers;
