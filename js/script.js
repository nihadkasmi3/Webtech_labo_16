const plants = ["varen", "cactus", "roos", "tulp"];

function printAll(plants) {
    plants.forEach((plant) => {
    console.log(plant);
});
}
printAll(plants);

function printWithIndex(plants){
    plants.forEach((plant, index) => {
        console.log(index, plant);
    });
}
printWithIndex(plants);