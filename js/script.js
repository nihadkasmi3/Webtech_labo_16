function calculate(number1, number2, callback){
      const sum = number1 + number2;
      callback(sum);
}

function print(result) {
    console.log(result);
}
calculate(5, 10, print);