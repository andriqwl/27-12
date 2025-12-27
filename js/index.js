let numbers = [3, 7, 5];
numbers[1] = 10;
console.log(numbers);

let strings = ["apple", "banana", "cherry"];
strings[strings.length] = "orange";
console.log(strings);

let numsForSum = [2, 4, 6, 8];
let sum = 0;
for (let i = 0; i < numsForSum.length; i++) {
  sum += numsForSum[i];
}
console.log(sum);

let fiveNumbers = [1, 2, 3, 4, 5];
for (let i = 0; i < fiveNumbers.length; i++) {
  console.log(fiveNumbers[i]);
}

let words = ["hello", "world", "javascript", "code", "frontend"];
for (let i = 0; i < words.length; i++) {
  if (words[i].length > 5) {
    console.log(words[i]);
  }
}

let tenNumbers = [3, 15, 7, 22, 9, 1, 18, 5, 11, 6];
let max = tenNumbers[0];
for (let i = 1; i < tenNumbers.length; i++) {
  if (tenNumbers[i] > max) {
    max = tenNumbers[i];
  }
}
console.log(max);

let evenNumbers = [];
for (let i = 0; i < tenNumbers.length; i++) {
  if (tenNumbers[i] % 2 === 0) {
    evenNumbers.push(tenNumbers[i]);
  }
}
console.log(evenNumbers);
