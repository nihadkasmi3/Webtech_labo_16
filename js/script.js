const prices = [130, 150, 80, 131, 90, 300, 212];

function calculateTotalPrice(prices){
    return prices.reduce((total, price) => total + price, 0);
}

console.log('De input array:', prices);

const totalPrice = calculateTotalPrice(prices);
console.log('De totale prijs is:', totalPrice);
