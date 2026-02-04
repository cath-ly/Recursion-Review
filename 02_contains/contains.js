const contains = function (object, search) {
  //base case if we find the word continue else if there is nothing or more ...
  const values = Object.values(object);

  if (values.includes(search)) return true;

  // filter obj to have only non-null data
  const nestedData = values.filter(
    (value) => typeof value === "object" && value,
  );
  // drop down in hierarchy
  return nestedData.some((nest) => contains(nest, search));
};

// Do not edit below this line
module.exports = contains;
