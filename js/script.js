const products = [
  { name: 'toetsenbord', price: 45 },
  { name: 'muis', price: 20 },
  { name: 'monitor', price: 180 },
  { name: 'webcam', price: 60 },
];

function findFirstExpensive(items, limit) {
    return items.find((product) => product.price > limit);
}
console.log(findFirstExpensive(products, 50));

function findByName(items, name){
    return items.find((product) => product.name === name);
}
console.log(findByName(products, 'muis'));

const mostExpensive = findFirstExpensive(products, 500);

if (mostExpensive === undefined) {
    console.log('Geen product gevonden boven die prijs');
} 
else {
  console.log(mostExpensive.name);
}