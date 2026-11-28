# Labo 16

Zorg dat je de volgende folderstructuur volgt:

```
webtechnologie/
├─ labo-01/
│  ├─ oefening-01/
│  │  ├─ index.html
│  │  ├─ images/
│  │  │  ├─ image-1.jpg
│  │  │  └─ image-n.jpg
│  │  ├─ css/
│  │  │   ├─ normalize.css
│  │  │   └─ style.css
│  │  └─ js/
│  │     └─ script.js
│  ├─ oefening-02/
│  └─ oefening-n/
├─ labo-02/
└─ labo-n/
```

- Gebruik steeds JS modules om globale variabelen te vermijden (`<script type="module" src="./path/to/script.js"></script>`)
- Volg de [Coding Guidelines](https://webtechnologie.programmeren-ap.be/coding-guidelines)
- Voor invoer kun je hardcoded variabelen of de `prompt()` functie gebruiken.
- Print resultaten uit in de console.

## Oefeningen callbacks

### oefening 1: bereken de som

#### leerdoelen

* kennismaken met het gebruik van callbacks in JavaScript
* begrijpen hoe functies als callback kunnen worden gebruikt

#### functionele analyse

Schrijf een JavaScript-functie genaamd `calculate` die twee getallen en een callback-functie accepteert. Deze callback-functie moet de som van de twee getallen afdrukken.

#### technische analyse

1. Schrijf een functie genaamd `calculate` die twee parameters (getallen) en een derde parameter (callback-functie) accepteert.
2. In de functie `calculate`, bereken de som van de twee getallen.
3. Roep de callback-functie aan met de berekende som als argument.
4. Lees in deze callback-functie het resultaat uit in de console.

#### voorbeeldinteractie
![voorbeeldinteractie](./voorbeeldinteractie-calculate.png)

### oefening 2: minstens twee

#### leerdoelen

* een eigen functie schrijven die een callback-functie als parameter aanvaardt
* begrijpen dat een callback een boolean kan teruggeven om een eigenschap te testen

#### functionele analyse

Schrijf een JavaScript-functie genaamd `atLeastTwo` die een array van getallen en een callback-functie accepteert. De functie geeft `true` terug als en slechts als minstens twee elementen voldoen aan de meegegeven functie.

#### technische analyse

1. Schrijf een arrow functie `isOdd` die via de returnwaarde aangeeft of een getal oneven is.
2. Schrijf een arrow functie `isEven` die via de returnwaarde aangeeft of een getal even is.
3. Verzin twee andere functies die op deze manier zeggen of een getal een bepaalde eigenschap heeft.
4. Schrijf een functie genaamd `atLeastTwo` die twee parameters accepteert: een array van getallen en een callback-functie.
5. Loop door de array en tel hoeveel elementen de callback `true` teruggeeft. Geef `true` terug zodra je er twee gevonden hebt, anders `false`.
6. Roep `atLeastTwo` op met elk van je vier functies en lees de resultaten uit in de console.

```js
console.log(atLeastTwo([2, 3, 4, 6, 8], isOdd)); // false
console.log(atLeastTwo([2, 3, 4, 5, 6, 8], isOdd)); // true
```

### oefening 3: rekenmachine

#### leerdoelen

* begrijpen hoe functies als returnwaarde kunnen worden gebruikt.
* toepassen van callbacks bij het maken van een eenvoudige rekenmachine.

#### functionele analyse

Schrijf een factory-functie genaamd `createCalculator` die een wiskundige bewerking ('add' of 'multiply') accepteert en een functie retourneert.

#### technische analyse

1. **Maak een functie genaamd `createCalculator`**
   Deze functie accepteert één parameter: een string genaamd `operation`.

2. **Gebruik een `if`-statement binnen `createCalculator`**
   Controleer of de waarde van `operation` gelijk is aan `'add'` of `'multiply'`.

3. **Retourneer een functie op basis van de bewerking**
   De geretourneerde functie moet:
    - Twee getallen **optellen** of **vermenigvuldigen**, afhankelijk van de opgegeven bewerking.
    - Daarna een **callback-functie** aanroepen met het resultaat.

   Krijgt `createCalculator` een andere waarde binnen, geef dan `null` terug.

4. **De geretourneerde functie accepteert drie parameters:**
    - `num1`: het eerste getal
    - `num2`: het tweede getal
    - `callback`: een functie die wordt aangeroepen met het resultaat

5. **Maak een aparte functie genaamd `printToConsole`**
   Deze functie accepteert één argument en logt dit naar de console.

6. **Gebruik de `createCalculator` functie**
   Roep de geretourneerde functie aan met twee getallen en de `printToConsole` callback.

#### voorbeeldinteractie

![voorbeeldinteractie](./voorbeeldinteractie-rekenmachine.png)

## Oefeningen array methodes

### oefening 4: alle elementen printen

#### leerdoelen

* kennismaken met de `forEach` functie van een array.
* begrijpen dat `forEach` een callback-functie oproept voor elk element.

#### functionele analyse

Schrijf een JavaScript-functie genaamd `printAll` die een array accepteert en elk element apart in de console print. Schrijf daarna een functie genaamd `printWithIndex` die van elk element ook de index meeprint.

#### technische analyse

1. Maak een array met minstens vier elementen.
2. Schrijf een functie genaamd `printAll` die één parameter (een array) accepteert.
3. Gebruik `forEach` met een callback-functie die elk element in de console print. Gebruik dus geen `for`-lus.
4. Roep de functie aan en lees het resultaat uit in de console.
5. Schrijf een functie genaamd `printWithIndex` die ook de index van elk element print, bijvoorbeeld `0: varen`. De callback van `forEach` krijgt de index als tweede parameter.
6. Roep de functie aan en lees het resultaat uit in de console.

### oefening 5: filteren en verdubbelen

#### leerdoelen

* Gebruik van de filter- en map-functies op arrays.
* Combinatie van verschillende array-functies in een enkele operatie.

#### functionele analyse

Schrijf een JavaScript-functie genaamd `filterAndDouble` die een array van getallen accepteert. De functie moet alle even getallen filteren en de overgebleven getallen verdubbelen.

#### technische analyse

1. Schrijf een functie genaamd `filterAndDouble` die een array van getallen accepteert.
2. Gebruik de filter-functie om alleen even getallen te behouden.
3. Gebruik de map-functie om de overgebleven getallen te verdubbelen.
4. Lees het resultaat uit in de console.

#### voorbeeldinteractie
![voorbeeldinteractie](./voorbeeldinteractie-filteren-en-verdubbelen.png)

### oefening 6: find

#### leerdoelen

* Gebruik van de `find` functie om één element in een array te zoeken.
* weten dat `find` `undefined` teruggeeft als er geen element voldoet.

#### functionele analyse

Schrijf een JavaScript-functie genaamd `findFirstExpensive` die een array van productobjecten en een prijslimiet accepteert. De functie geeft het eerste product terug dat duurder is dan die limiet.

#### technische analyse

1. Maak een array met minstens vier objecten die elk een `name` en een `price` hebben.
2. Schrijf een functie genaamd `findFirstExpensive` die twee parameters accepteert: de array van objecten en een prijslimiet.
3. Gebruik de `find` functie met een callback die true teruggeeft voor producten die duurder zijn dan de limiet.
4. Schrijf ook een functie genaamd `findByName` die het product met een bepaalde naam teruggeeft.
5. Roep `findFirstExpensive` ook op met een limiet waar geen enkel product aan voldoet. Vang het resultaat `undefined` op met een `if`-statement en print een duidelijke boodschap.
6. Lees de resultaten uit in de console.

### oefening 7: sorteren van objecten

#### leerdoelen

* kennismaken met het sorteren van arrays met objecten op basis van een specifiek attribuut.
* begrijpen hoe de sort-functie werkt met aangepaste vergelijkingsfuncties.

#### functionele analyse

Schrijf een JavaScript-functie genaamd `sortByAttribute` die een array van objecten en een attribuutnaam accepteert. De functie moet de array van objecten sorteren op basis van het opgegeven attribuut.

#### technische analyse

1. Maak een array met minstens drie objecten die elk een `name` (string) en een `age` (getal) hebben.
2. Schrijf een functie genaamd `sortByAttribute` die twee parameters accepteert: de array van objecten en de attribuutnaam om op te sorteren.
3. Gebruik de sort-functie met een aangepaste vergelijkingsfunctie om de array van objecten te sorteren op het opgegeven attribuut.
4. `sort()` past de originele array aan. Geef daarom een kopie mee (met de spread-operator), zodat je achteraf het origineel en het resultaat naast elkaar kunt printen.
5. Roep de functie één keer op met `'age'` en één keer met `'name'` en lees beide resultaten uit in de console.

> Tip: voor deze oefening kun je er van uitgaan dat de strings die je gaat sorteren allemaal met een hoofdletter beginnen en géén accenten bevatten, zodat je dezelfde callback functie kunt gebruiken voor string en number vergelijkingen

#### voorbeeldinteractie

![voorbeeldinteractie](./voorbeeldinteractie-sorteren-van-objecten.png)

### oefening 8: alfabetisch sorteren van objecten

#### leerdoelen

* objecten alfabetisch sorteren op een string-attribuut.
* `localeCompare` combineren met `toSorted` zodat de originele array ongewijzigd blijft.

#### functionele analyse

Sorteer een array van artiesten alfabetisch op naam. In die namen komen hoofdletters en accenten voor, dus een gewone vergelijking met `>` volstaat niet.

#### technische analyse

Gebruik de volgende array:

```js
const artists = [
  { name: 'Stromae', streams: 4200 },
  { name: 'Élodie', streams: 1800 },
  { name: 'angèle', streams: 3100 },
  { name: 'Balthazar', streams: 900 },
];
```

1. Sorteer de array met een callback die de namen vergelijkt met `<` en `>` en print het resultaat. Verklaar in een commentaar waarom `angèle` en `Élodie` achteraan belanden.
2. Schrijf een functie genaamd `sortByName` die een array van artiesten accepteert en een nieuwe, alfabetisch gesorteerde array teruggeeft.
3. Gebruik `localeCompare` op het `name`-attribuut in de callback, zodat de volgorde wel klopt.
4. Print de gesorteerde array én de originele array in de console, zodat je ziet dat het origineel niet aangepast is.

### oefening 9: reduce

#### leerdoelen

* Gebruik van de de reduce functie op arrays.

#### functionele analyse

Schrijf een JavaScript-functie genaamd `calculateTotalPrice` die een array van getallen accepteert. De functie moet alle getallen met elkaar optellen.

#### technische analyse

1. Schrijf een functie genaamd `calculateTotalPrice` die een array van getallen accepteert.
2. Gebruik de reduce functie om alle getallen in de array met elkaar op te tellen
3. Lees het resultaat uit in de console.

#### voorbeeldinteractie

![voorbeeldinteractie](./voorbeeldinteractie-reduce.png)
