function merge(left, right) {
  //merge the two sorted arrays
  if (left >= right) {
    return left.push(right);
  } else {
    return right.push(left);
  }
}

function mergeSort(array) {
  if (array.length === 1) {
    return;
  }
  //split left and right half
  const mid = Math.floor(array.length / 2);
  const left = mergeSort(array.slice(0, mid));
  const right = mergeSort(array.slice(mid + 1));
  return merge(left, right);
}

module.exports = mergeSort;
