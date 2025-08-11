//Write a function to count the number of vowels in a string.

//soution-1

function countVowels(str) {
  let count = 0;
  for (i = 0; i < str.length; i++) {
    if (
      str[i] == "a" ||
      str[i] == "A" ||
      str[i] == "e" ||
      str[i] == "E" ||
      str[i] == "i" ||
      str[i] == "I" ||
      str[i] == "o" ||
      str[i] == "O" ||
      str[i] == "u" ||
      str[i] == "U"
    ) {
      count++;
    }
  }
  return count;
}

//solution-2

function countVowels2(str) {
  const vowels = ["a", "e", "i", "o", "u"];
  let count = 0;

  for (const char of str.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count++;
}

console.log(countVowels2("Amar sonar bangla aami tomay valobashi"));
console.log(countVowels("Amar sonar bangla aami tomay valobashina"));
