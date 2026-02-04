const permutations = function (array) {
  let res = [];
  function recPerm(perm) {
    // recursion add an array once its the length of the said array
    if (perm.length === array.length) {
      res.push([...perm]);
      return;
    }
    for (let i = 0; i < array.length; i++) {
      // recurse with new element
      if (!perm.includes(array[i])) {
        perm.push(array[i]);
        recPerm(perm);
        perm.pop();
      }
    }
  }
  // "backtrack"
  recPerm([]);
  return res;
};

// Do not edit below this line
module.exports = permutations;
