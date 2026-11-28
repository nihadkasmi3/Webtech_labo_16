function atLeastTwo(numbers, callback){
    let count = 0;

      for (const number of numbers) {
        if (callback(number)) {
            count++;
        }
        if (count >= 2) return true;
    }
    return false;
}

const isOdd = (number) => number % 2 !== 0;

const isEven = (number) => number % 2 === 0;

const isGreatherThenFour = (number) => number > 4;
const isMultipleOfFour = (number) => num % 4 === 0;

console.log(atLeastTwo([2, 3, 4, 6, 8], isOdd)); // false
console.log(atLeastTwo([2, 3, 4, 5, 6, 8], isOdd)); // true
console.log(atLeastTwo([2, 3, 4, 6, 8], isEven)); 


