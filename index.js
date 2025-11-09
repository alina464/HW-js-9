// 1
function logItems(array) {
    for (const element of array) {
    const index = array.indexOf(element);
    console.log(`${index + 1} - ${element}`);
    }
}
const f = ['Mango', 'Poly', 'Ajax'];
logItems(f);

// або

function logItems1(array) {
    for(let i = 0; i < array.length; i ++) {
        console.log(`${i + 1} - ${array[i]}`);
    }
}
const array = ['Mango', 'Poly', 'Ajax'];
logItems1(array);


// 2
function calculateEngravingPrice(message, pricePerWord) {
    const words = message.split(" ");
    let total = 0;
    for(const word of words) {
        total = total + pricePerWord
    }
    return total
}
console.log(calculateEngravingPrice("I love english", 10));


// 3

function findLongestWord(string) {
    let word = string.split(' ');
    let longestWord = '';
    for(let element of word) {
        if (element.length > longestWord.length) {
            longestWord = element
        }    
    }
    return longestWord
}
console.log(findLongestWord('Hello my name is Alinaa'));
// 4
// Напиши функцію formatString(string) яка приймає рядок і форматує його якщо необхідно.
// Якщо довжина рядка не перевищує 40 символів, функція повертає її в початковому вигляді.
// Якщо довжина більше 40 символів, то функція обрізає рядок до 40-ка символів і додає в кінець 
// рядка три крапки '...', після чого повертає укорочену версію.
function formatString(string) {
  if (string.length <= 40) {
    return string;
  } else {
    return string.slice(0, 40) + '...';
  }
}
let string = "Helooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooo";
console.log(formatString(string));

// 5
function checkForSpam(message) {
    const lowerMessage = message.toLowerCase();
    if (lowerMessage.includes("spam")  || lowerMessage.includes("sale")) {
        return true
    }
    else {
        return false
    }
}
let message = "SpAm hi here";
console.log(checkForSpam(message));

// 6

let input;
const numbers = [];
let total = 0;

while (true) {
  input = prompt("your numbers (cancel to stop)");
  if (input === null) {
    break;
  }
  const number = Number(input);
  if (isNaN(number)) {
    alert("It's not a number, try again");
    continue;
  }
  numbers.push(number);
}
if (numbers.length > 0) {
  for (const element of numbers) {
    total += element;
  }
  console.log(`Sum is ${total}`);
} else {
  console.log("You didnt't write any number");
}