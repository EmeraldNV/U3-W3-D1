//1) Quali sono i tipi primitivi principali in TypeScript?

/* sono string num boolean null e undefined*/ 

//2) Crea tre variabili tipizzate: una stringa con il tuo nome, un numero con la tua età, e un booleano che indica se stai studiando TypeScript.

/* const nome:string = "Abdellah" */ 
/* const age:number = 32 */ 
/* const typescript:boolean = true */ 

//3) Tipizza il parametro della seguente funzione:

/*const greet:string = (name) => {  return "Ciao " + name }*/

//4) Specifica il tipo di ritorno della seguente funzione:

/* const sum = (a: number, b: number) => {  return a + b }
number

*/

//5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.

/*const prezzo = (price:number, iva:number) => {
return (price/100)*iva
}
prezzo(50,22);
*/ 


//6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.

/*const Prezzo = (PrimaParola:string, SecondaParola:string) => {
return PrimaParola + SecondaParola
}
prezzo("Piano,forte");
*/ 


//7) Cos'è un Type Union e come si scrive?

/* Significa oppure */





//8) Crea una variabile che possa contenere un numero, null o undefined.

/* const unione: number | null | undefined */


//9) Crea un tipo per rappresentare i giorni della settimana usando union di stringhe letterali.

/* const settimana: "Lunedi" | "Martedi" | "Mercoledi" | "Giovedi" | "Venerdi" | "Sabato" | "Domenica"

//10) Tipizza il seguente array di numeri nei due modi possibili:

//const numbers = [1, 2, 3]

numbers:number[] = [1, 2, 3]
numbers Array<number> = [1, 2, 3]


//11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.

const tupla:[string,string,string,number,number] = ["1","2","3",1,2]

//12) Qual è la differenza tra type e interface?

/*Type usa elementi primitivi e sono possibili le unioni e tuple */

//13) Definisci un'interfaccia in TypeScript per un oggetto dotato di proprietà "firstname", "firstname", e "age".

/* interface MyObj {
firstname: string
firstname: string
age: number
}


//14) Crea un'interfaccia per un utente con email obbligatoria e telefono opzionale.

/* interface MyObj {
email: string
telefono?:number
}

//15) Crea un array tipizzato di oggetti "Studente" con nome e voto.

/* interface Studente {
nome:string
voto:boolean
}

const studente1:Studente {
nome:Abdellah
voto:10
}

//16) Crea un'interfaccia base "Veicolo" e estendila per creare "Auto".

/* interface Veicolo {
  marca: string;
  modello: string;

}

interface Auto extends Veicolo {
  tipo:string
}
*/


//17) Crea un oggetto che implementi l'interfaccia Auto.

/* const Auto1:Auto {
marca: "Audi"
modello: "A3"
marca: "Hatchback"

}*/

//18) Cosa sono i Generics in TypeScript?

/*codice riutilizzabile e tipizzato*/


//19) È possibile avere più tipi generici in un'interfaccia?

/* si */

//20) Crea un'interfaccia generica per una risposta API.  

/* interface Risposta<any,boolean,number>{
data:any
promise:boolean
}
*/
