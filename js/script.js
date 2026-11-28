function sortByAttribute(objectArray, attributeName) {
  objectArray.sort((a, b) => {
    if (a[attributeName] < b[attributeName]) return -1;
    if (a[attributeName] > b[attributeName]) return 1;
    return 0;
  });
  return objectArray;
}

const people = [
  { name: 'Bob', age: 50 },
  { name: 'Charlie', age: 45 },
  { name: 'Alice', age: 30 },
];

const sortedByAge = sortByAttribute([...people], 'age');
const sortedByName = sortByAttribute([...people], 'name');

console.log('De originele array:', people);
console.log('Gesorteerd op age:', sortedByAge);
console.log('Gesorteerd op name:', sortedByName);