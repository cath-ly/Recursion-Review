function merge(array, left, mid, right) {
  //starting the merge we must first create copies of array to pass in recursion!
  const leftBound = mid - left + 1;
  const leftArr = new Array(leftBound);

  const rightBound = right - mid;
  const rightArr = new Array(rightBound);

  // copies the array and splits into the two arrays: leftArr & rightArr
  for (let leftInd = 0; leftInd < leftBound; leftInd++) {
    leftArr[leftInd] = array[left + leftInd];
  }

  for (let rightInd = 0; rightInd < rightBound; rightInd++) {
    rightArr[rightInd] = array[right + rightInd];
  }

  //merge the two sorted arrays
  let i = 0,
    j = 0,
    k = left;
  while (i < leftArr.length && j < rightArr.length) {
    if (leftArr[i] <= rightArr[j]) {
      array[k] = leftArr[i];
      i = i + 1;
    } else {
      array[k] = rightArr[j];
      j = j + 1;
    }
    k = k + 1;
  }
  while (i < leftArr.length) {
    array[k] = leftArr[i];
    i = i + 1;
    k = k + 1;
  }
  while (j < rightArr.length) {
    array[k] = rightArr[j];
    j = j + 1;
    k = k + 1;
  }
  return array;
}

function mergeSort(array, left, right) {
  if (array.length <= 1) return array;
  if (left >= right) {
    return;
  }
  //split left and right half
  const mid = Math.floor(right / 2);
  mergeSort(array, left, mid);
  mergeSort(array, mid + 1, right);
  return merge(array, left, mid, right);
}

module.exports = mergeSort;
