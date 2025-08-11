// Write a function to find the longest word in a given string.

function findLongestWord(str) {
  let words = str.split(" ");
  let longestWord = "";

  for (const word of words) {
    if (word.length > longestWord.length) {
      longestWord = word;
    }
  }
  return longestWord;
}

console.log(
  findLongestWord("I am learning Programming to become a programmerrrrr")
);
