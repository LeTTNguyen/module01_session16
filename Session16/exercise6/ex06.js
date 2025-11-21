function sumArray(arr) {
  return arr.reduce((sum, value) => {
    return sum + value;
  }, 0);
}
const arr1 = [1, 2, 3, 4, 5, 6];
console.log(sumArray(arr1));

const arr2 = [10, 20, 30, 40, 50];
console.log(sumArray(arr2));

const arr3 = [1, 3, 5, 7, 9];
console.log(sumArray(arr3));
