const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

function filterAndDouble(numbers) {
    const evenNumbers = numbers.filter((numbers) => numbers % 2 === 0);
    const doubleNumbers = evenNumbers.map((numbers) => numbers * 2);

    return doubleNumbers;
}

const resultArray = filterAndDouble(numbers);

console.log('De input array:', numbers);
console.log('Gefilterd en verdubbeld:', resultArray);