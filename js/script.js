const artists = [
  { name: 'Stromae', streams: 4200 },
  { name: 'Élodie', streams: 1800 },
  { name: 'angèle', streams: 3100 },
  { name: 'Balthazar', streams: 900 },
];
//Kleine letters komen na grote letter, dat is wat je hebt geschreven binnen de if statements.
const wronglySorted = artists.toSorted((a, b) => {
  if (a.name < b.name) return -1;
  if (a.name > b.name) return 1;
  return 0;
});
console.log('Fout gesorteerd:', wronglySorted);

function sortByName(artistsArray) {
  return artistsArray.toSorted((a, b) => a.name.localeCompare(b.name));
}

console.log('Juist gesorteerd:', sortByName(artists));
console.log('Origineel:', artists);