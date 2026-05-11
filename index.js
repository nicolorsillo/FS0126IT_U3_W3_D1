"use strict";
// 1) Quali sono i tipi primitivi principali in TypeScript?
// - string
// - number
// - boolean
// - undefined
// - null
// - any
// 2) Crea tre variabili tipizzate: una stringa con il tuo nome, un numero con la tua età, e un booleano che indica se stai studiando TypeScript.
let myName = "Nicolò";
let age = 27;
let study = true;
// 3) Tipizza il parametro della seguente funzione:
// const greet = (name) => { return "Ciao " + name }
const greet = (name) => {
    return "Ciao " + name;
};
// 4) Specifica il tipo di ritorno della seguente funzione:
// const sum = (a: number, b: number) => { return a + b }
const sum = (a, b) => {
    return a + b;
};
// 5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.
const gross = (net) => {
    return net + (net / 100) * 22;
};
// 6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.
const stringsLenght = (a, b) => {
    return a.length + b.length;
};
// 7) Cos'è un Type Union e come si scrive?
// permette di definere più tipi differenti ad una variabile e si scrive con i tipi assegnati interallati da |
// 8) Crea una variabile che possa contenere un numero, null o undefined.
let mixedVar;
// 10) Tipizza il seguente array di numeri nei due modi possibili:
// const numbers = [1, 2, 3]
const numbers1 = [1, 2, 3];
const numbers2 = [1, 2, 3];
// 11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.
const tuple = [
    "aa",
    "bb",
    "cc",
    1,
    2,
];
const studentsClass = [
    {
        name: "Mario",
        vote: 7,
    },
    {
        name: "Michele",
        vote: 9,
    },
];
// 17) Crea un oggetto che implementi l'interfaccia Auto.
const concessionaria = {
    marca: "Audi",
    anno: 2022,
    auto: true,
};
// 18) Cosa sono i Generics in TypeScript?
// I "generics" in TS sono dei placeholder che andranno sostituiti nell'utilizzo con dei valori di TIPO;
// possono servire in alcune situazioni come nelle interfacce per renderle più versatili e riutilizzabili
// 19) È possibile avere più tipi generici in un'interfaccia?
// 20) Crea un'interfaccia generica per una risposta API.
