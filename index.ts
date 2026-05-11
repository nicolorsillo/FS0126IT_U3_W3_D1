// 1) Quali sono i tipi primitivi principali in TypeScript?

// - string
// - number
// - boolean
// - undefined
// - null
// - any

// 2) Crea tre variabili tipizzate: una stringa con il tuo nome, un numero con la tua età, e un booleano che indica se stai studiando TypeScript.

let myName: string = "Nicolò"
let age: number = 27
let study: boolean = true

// 3) Tipizza il parametro della seguente funzione:
// const greet = (name) => { return "Ciao " + name }

const greet = (name: string) => {
  return "Ciao " + name
}

// 4) Specifica il tipo di ritorno della seguente funzione:
// const sum = (a: number, b: number) => { return a + b }

const sum = (a: number, b: number): number => {
  return a + b
}

// 5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.

const gross = (net: number): number => {
  return net + (net / 100) * 22
}

// 6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.

const stringsLenght = (a: string, b: string): number => {
  return a.length + b.length
}

// 7) Cos'è un Type Union e come si scrive?

// permette di definere più tipi differenti ad una variabile e si scrive con i tipi assegnati interallati da |

// 8) Crea una variabile che possa contenere un numero, null o undefined.

let mixedVar: number | null | undefined

// 9) Crea un tipo per rappresentare i mesi dell'anno usando union di stringhe letterali.

type Months =
  | "Gennaio"
  | "Febbraio"
  | "Marzo"
  | "Aprile"
  | "Maggio"
  | "Giugno"
  | "Luglio"
  | "Agosto"
  | "Settembre"
  | "Ottobre"
  | "Novembre"
  | "Dicembre"

// 10) Tipizza il seguente array di numeri nei due modi possibili:
// const numbers = [1, 2, 3]

const numbers1: number[] = [1, 2, 3]
const numbers2: Array<number> = [1, 2, 3]

// 11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.

const tuple: readonly [string, string, string, number, number] = [
  "aa",
  "bb",
  "cc",
  1,
  2,
]

// 12) Qual è la differenza tra type e interface?

// type è usato tipicamente per definire il tipo di una variabile o costante singola mentre interface più generalmente usato per definire i tipi di un oggetto ed in più ha la possibilità di essere esteso

// 13) Definisci un'interfaccia in TypeScript per un oggetto dotato di proprietà "firstname", "lastname", e "age".

interface Me {
  firstname: string
  lastname: string
  age: string
}

// 14) Crea un'interfaccia per un utente con email obbligatoria e telefono opzionale.

interface User {
  email: string
  number?: number
}

// 15) Crea un array tipizzato di oggetti "Studente" con nome e voto.

interface Student {
  name: string
  vote: number
}

const studentsClass: Student[] = [
  {
    name: "Mario",
    vote: 7,
  },
  {
    name: "Michele",
    vote: 9,
  },
]

// 16) Crea un'interfaccia base "Veicolo" e estendila per creare "Auto".

interface Veicolo {
  marca: string
  anno: number
}

interface Auto extends Veicolo {
  auto: boolean
}

// 17) Crea un oggetto che implementi l'interfaccia Auto.

const concessionaria: Auto = {
  marca: "Audi",
  anno: 2022,
  auto: true,
}

// 18) Cosa sono i Generics in TypeScript?

// I "generics" in TS sono dei placeholder che andranno sostituiti nell'utilizzo con dei valori di TIPO;
// possono servire in alcune situazioni come nelle interfacce per renderle più versatili e riutilizzabili

// 19) È possibile avere più tipi generici in un'interfaccia?

// 20) Crea un'interfaccia generica per una risposta API.
