//You are given an array of numbers. Count how many times the a number is repeated in the array.

function countRepeat(arr, findNumber) {
  let count = 0;
  for (const number of arr) {
    if (number == findNumber) {
      count++;
    }
  }
  return count;
}

console.log(countRepeat([5, 6, 11, 12, 98, 5], 5));
