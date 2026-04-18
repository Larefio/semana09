//Haya el promedio de todos los elementos del arreglo.

// Ejm:
// Entrada: [2, 6, 1, 8]
// Salida:
// Promedio: 4.25

// let numeros = [2, 6, 1, 8];
// let suma = 0;

// for (let i = 0; i < numeros.length; i++) {
//   suma = suma + numeros[i];
// }
// let promedio = suma / numeros.length;
// console.log("Promedio:", promedio);



// De un arreglo de números, retornar la suma de todos los números pares.
// Ejm:
// Entrada: [1, 2, 5, 8, 9, 12, 2, 3]
// Salida: 2+8+12+2 = 24

// let numeros = [1, 2, 5, 8, 9, 12, 2, 3];
// let sumaPares = 0;

// for (let i = 0; i < numeros.length; i++) {
//   if (numeros[i] % 2 === 0) {
//     sumaPares = sumaPares + numeros[i];
//   }
// }

// console.log("La suma de los pares es:", sumaPares);

// Escriba un programa en JavaScript para mostrar el nombre del libro y el nombre
// del autor de los libros que tengan el estado de lectura “true”.
// const library = [
// { author: 'Bill Gates', title: 'The Road Ahead', // readingStatus: true },
// { author: 'Steve Jobs', title: 'Walter Isaacson', // readingStatus: true,},
// { author: 'Suzanne Collins', title: 'Mockingjay: The Final Book of The Hunger Games', readingStatus: false,},
// ];

// let library = [
//   { author: 'Bill Gates', title: 'The Road Ahead', readingStatus: true },
//   { author: 'Steve Jobs', title: 'Walter Isaacson', readingStatus: true },
//   { author: 'Suzanne Collins', title: 'Mockingjay: The Final Book of The Hunger Games', readingStatus: false }
// ];

// for (let i = 0; i < library.length; i++) {
//   if (library[i].readingStatus === true) {
//     console.log("Libro: " + library[i].title);
//     console.log("Autor: " + library[i].author);
//   }
// }

// Crear un programa que tome dos arreglos de números y que retorne un booleano,
// unir los dos arreglos en uno solo, si la longitud del nuevo arreglo es mayor o igual
// a 10 que retorne true si es menor a 10 que retorne false.
// Ejm:
// Entrada:
// Arreglo1: [2, 5, 2, 3, 7, 2]
// Arreglo2: [1, 5, 3, 3]
// Salida:
// ArregloNuevo: [2, 5, 2, 3, 7, 2, 1, 5, 3, 3]
// True

// let arreglo1 = [2, 5, 2, 3, 7, 2];
// let arreglo2 = [1, 5, 3, 3];

// let arregloNuevo = [...arreglo1,...arreglo2]; //... es para copiar

// for (let i = 0; i < arreglo1.length; i++) {
//   arregloNuevo.push(arreglo1[i]);
// }

// for (let i = 0; i < arreglo2.length; i++) {
//   arregloNuevo.push(arreglo2[i]);
// }

// let resultado = arregloNuevo.length >= 10;

// console.log(arregloNuevo);
// console.log(resultado);

// arreglos de números enteros y retornar un único arreglo, cada elemento del
// arreglo debe estar multiplicado por dos. ej: [2,5,2][1,5,3] -> [4,10,4,2,10,6].

// Ejm:
// Entrada:
// Arreglo1: [2, 5, 2]
// Arreglo2: [1, 5, 3]
// Salida:
// ArregloNuevo: [4, 10, 4, 2, 10, 6]

// let arreglo1 = [2, 5, 2];
// let arreglo2 = [1, 5, 3];

// let arregloNuevo = [];

// for (let i = 0; i < arreglo1.length; i++) {
//   arregloNuevo.push(arreglo1[i] * 2);
// }

// for (let i = 0; i < arreglo2.length; i++) {
//   arregloNuevo.push(arreglo2[i] * 2);
// }

// console.log(arregloNuevo);

// Crea un programa que solicite al usuario 2 números entre 1 y 50. Posteriormente
// mostrar en consola los números del 1 hasta al 50, pero añadir el mensaje “¡Lotería!”
// solo al mostrar los números indicados por el usuario.
// Ejm:
// Primer número: 2
// Segundo número: 5
// Salida de muestra:
// 1
// Lotería!
// 3
// 4
// Lotería!
// 6
// .
// .
// .
// 50

// let num1 = Number(prompt('Ingresa el primer número (1-50):'));
// let num2 = Number(prompt('Ingresa el segundo número (1-50):'));

// for (let i = 1; i <= 50; i++) {
//   if (i === num1 || i === num2) {
//     console.log("¡Lotería!");
//   } else {
//     console.log(i);
//   }
// }

// Escriba un programa de JavaScript que itera enteros del 1 al 100. Pero para
// múltiplos de tres, imprima "Fizz" en lugar del número y para múltiplos de cinco
// imprima "Buzz". Para números múltiplos de tres y cinco, imprima "FizzBuzz".
// Salida de muestra:
// 1
// 2
// Fizz
// 4
// Buzz
// Fizz
// 7
// 8
// Fizz
// .
// .
// .
// 14
// FizzBuzz
// 16
// .
// .

// for (let i = 1; i <= 100; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     console.log("FizzBuzz");
//   } else if (i % 3 === 0) {
//     console.log("Fizz");
//   } else if (i % 5 === 0) {
//     console.log("Buzz");
//   } else {
//     console.log(i);
//   }
// }

// Solicitar al usuario una calificación (entre 1 y 10). Luego se debe comprobar que el
// número efectivamente esté en ese rango, si no lo está imprima un mensaje de
// error. Si lo está, imprima “reprobado” si la calificación es inferior a 6, “regular” si
// está entre 6 y 8, “bien” si es 9, y por último, “excelente” si es 10.

// let nota = prompt("Ingresa una calificación (1-10):");

// if (nota < 1 || nota > 10) {
//   console.log("Error: la calificación debe estar entre 1 y 10");
// } else {
//   if (nota < 6) {
//     console.log("reprobado");
//   } else if (nota >= 6 && nota <= 8) {
//     console.log("regular");
//   } else if (nota == 9) {
//     console.log("bien");
//   } else if (nota == 10) {
//     console.log("excelente");
//   }
// }

// Crea un programa que pida al usuario el diámetro de una rueda y su grosor (en metros).

// a) Si el diámetro es superior a 1.4 debe mostrarse el mensaje “La rueda es para
// un vehículo grande”. Si es menor o igual a 1.4 pero mayor que 0.8 debe
// mostrarse el mensaje “La rueda es para un vehículo mediano”. Si no se
// cumplen ninguna de las condiciones anteriores debe mostrarse por pantalla
// el mensaje “La rueda es para un vehículo pequeño”.

// b) Si el diámetro es superior a 1.4 con un grosor inferior a 0.4, o si el diámetro es
// menor o igual a 1.4 pero mayor que 0.8, con un grosor inferior a 0.25, deberá
// mostrarse el mensaje “El grosor para esta rueda es inferior al recomendado”

// Ejm:
// Entrada:
// Ingrese el diámetro de una rueda = 1.1
// Ingrese el grosor de la rueda = 0.24
// Salida:
// La rueda es para un vehículo mediano.
// Su grosor es inferior al recomendado.

// let diametro = prompt("Ingrese el diámetro:");
// let grosor = prompt("Ingrese el grosor:");

// if (diametro > 1.4) {
//   console.log("La rueda es para un vehículo grande");

//   if (grosor < 0.4) {
//     console.log("El grosor para esta rueda es inferior al recomendado");
//   }

// } else if (diametro > 0.8) {
//   console.log("La rueda es para un vehículo mediano");

//   if (grosor < 0.25) {
//     console.log("El grosor para esta rueda es inferior al recomendado");
//   }

// } else {
//   console.log("La rueda es para un vehículo pequeño");
// }



//  Escribe un programa que responda a un usuario que quiere comprar un helado en
// una conocida marca de comida rápida cuánto le costará en función del topping
// que elija.
// • El helado sin topping cuesta 50 MXN.
// • El topping de oreo cuesta 10 MXN.
// • El topping de KitKat cuesta 15 MXN.
// • El topping de brownie cuesta 20 MXN.
// En caso de no disponer del topping solicitado por el usuario, el programa le
// indicará “no tenemos este topping, lo sentimos.” y a continuación le informará el
// precio del helado sin ningún topping.

let topping = prompt("Elige un topping (oreo, kitkat, brownie):");

let precio = 50;

// if (topping === "oreo") {
//   precio = precio + 10;
//   console.log("El precio es: " + precio + " MXN");

// } else if (topping === "kitkat") {
//   precio = precio + 15;
//   console.log("El precio es: " + precio + " MXN");

// } else if (topping === "brownie") {
//   precio = precio + 20;
//   console.log("El precio es: " + precio + " MXN");

// } else {
//   console.log("No tenemos este topping, lo sentimos.");
//   console.log("El precio es: 50 MXN");
// }

// switch (topping){
//     case "oreo":
//         precio = precio + 10;
//         break
//     case "kitkat":
//         precio = precio + 15;
//         break
//     case "brownie":
//         precio = precio + 20;
//         break
//     default:
//         precio = 50;
// }
// console.log("El precio del helado es: " + precio);



// Un conocido portal de educación en tecnología está ofreciendo programas para
// aprender a desarrollar aplicaciones. Escribe un programa que le indique a la
// persona interesada cuánto deberá pagar mensualmente de acuerdo a la opción
// elegida.
// El programa educativo contempla 3 diferentes niveles, cada uno con su costo
// mensual:
// • Course: $4999 MXN
// • Carrera $3999 MXN
// • Master: $2999 MXN
// Adicionalmente preguntar si cuenta con alguna beca y aplicar el descuento
// correspondiente al precio final.
// • Beca Facebook: 20% de descuento.
// • Beca Google: 15% de descuento.
// • Beca Jesua: 50% de descuento.
// Finalmente, además del precio mensual con descuento, indicar al usuario cuánto
// gastaría en total por el curso elegido, tomando en cuenta las siguientes
// duraciones:
// • Course: 2 meses
// • Carrera 6 meses
// • Master: 12 meses


// let programa = prompt("Elige programa (course, carrera, master):");
// let beca = prompt("¿Tienes beca? (facebook, google, jesua o ninguna)");

// let precio = 0;
// let meses = 0;

// if (programa === "course") {
//   precio = 4999;
//   meses = 2;
// } else if (programa === "carrera") {
//   precio = 3999;
//   meses = 6;
// } else if (programa === "master") {
//   precio = 2999;
//   meses = 12;
// }

// if (beca === "facebook") {
//   precio = precio - (precio * 0.20);
// } else if (beca === "google") {
//   precio = precio - (precio * 0.15);
// } else if (beca === "jesua") {
//   precio = precio - (precio * 0.50);
// }

// let total = precio * meses;

// console.log("Pago mensual: " + precio + " MXN");
// console.log("Total del curso: " + total + " MXN");


// Realizar un programa que ayude a calcular el total a pagar de acuerdo a la 
// distancia recorrida por un vehículo con cargo extra por los litros consumidos, 
// tomando en consideración lo siguiente:  
// Si el vehículo es “coche”, el precio kilometro ha de ser 0.20, si es “moto” ha de ser 
// 0.10 y si es “autobús” 0.5.  
// Si los litros consumidos están entre 0 y 100 se ha de añadir 5 al costo total, si es 
// mayor la cantidad de litros consumidos se ha de añadir 10 al total.  
// Considere qué: total a pagar = (precio kilometro x kms recorridos) + extra por litros 
// consumidos.


// let vehiculo = prompt("Tipo de vehículo (coche, moto, autobus):");
// let kms = prompt("Kilómetros recorridos:");
// let litros = prompt("Litros consumidos:");

// let precioKm = 0;

// if (vehiculo === "coche") {
//   precioKm = 0.20;
// } else if (vehiculo === "moto") {
//   precioKm = 0.10;
// } else if (vehiculo === "autobus") {
//   precioKm = 0.5;
// }

// let extra = 0;

// if (litros >= 0 && litros <= 100) {
//   extra = 5;
// } else if (litros > 100) {
//   extra = 10;
// }

// let total = (precioKm * kms) + extra;

// console.log("Total a pagar:", total);


