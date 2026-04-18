// Crea un programa que solicite al usuario números, si lo que este introduce es un
// número, guardarlo en un arreglo. Para terminar de preguntar al usuario debe
// ingresar el número 0. Finalmente mostrar la lista de números capturados en
// pantalla o en la consola.

// let numeros = [];
// let input;

// while (true) {
//     input = prompt("Ingresa un número (0 para terminar):");

//     let num = Number(input);

//     if (isNaN(num)) {
//         alert("No es un número válido");
//         continue;
//     }

//     if (num === 0) {
//         break;
//     }

//     numeros.push(num);
// }

// alert("Números ingresados: " + numeros.join(", "));

// Crea un programa que solicite al usuario letras o palabras, si es así guardar el
// resultado. Para terminar de preguntar al usuario no debe escribir valor alguno. Al
// terminar de capturar, mostrar en pantalla la concatenación de todas las palabras
// capturadas.

// let palabras = [];
// let input;

// while (true) {
//     input = prompt("Ingresa una palabra (vacío para terminar):");

//     if (input === "") {
//         break;
//     }

//     palabras.push(input);
// }

// let resultado = palabras.join(" ");

// alert("Texto final: " + resultado);
// console.log(resultado);




// Dado un arreglo, invierte el orden de sus elementos

// let arr = [1, 2, 3, 4, 5];
// arr.reverse();
// console.log(arr);




// Dada una cadena de texto, cuenta cuántas vocales contiene.

// let texto = prompt("Ingresa un texto:");
// let contador = 0;

// let vocales = "aeiouAEIOU";

// for (let i = 0; i < texto.length; i++) {
//     if (vocales.includes(texto[i])) {
//         contador++;
//     }
// }

// alert("Cantidad de vocales: " + contador);
// console.log(contador);



// Dado un arreglo de números, encuentra el índice del número menor.

// let arr = [8, 3, 15, 1, 9];

// let indiceMenor = 0;

// for (let i = 1; i < arr.length; i++) {
//     if (arr[i] < arr[indiceMenor]) {
//         indiceMenor = i;
//     }
// }

// console.log("Índice del menor:", indiceMenor);
// console.log("Valor menor:", arr[indiceMenor]);



// Genera un arreglo con todos los divisores de un número dado.

// let num = Number(prompt("Ingresa un número:"));
// let divisores = [];

// for (let i = 1; i <= num; i++) {
//     if (num % i === 0) {
//         divisores.push(i);
//     }
// }

// alert("Divisores: " + divisores.join(", "));
// console.log(divisores);



// Dado un número n, calcula su factorial (es decir, n!).

// let n = Number(prompt("Ingresa un número:"));
// let factorial = 1;

// for (let i = 1; i <= n; i++) {
//     factorial *= i;
// }

// alert("Factorial: " + factorial);
// console.log(factorial);




// Cuenta cuántas veces aparece un carácter específico en una cadena de texto.
// let texto = prompt("Ingresa un texto:");
// let caracter = prompt("Ingresa el carácter a buscar:");

// let contador = 0;

// for (let i = 0; i < texto.length; i++) {
//     if (texto[i] === caracter) {
//         contador++;
//     }
// }

// console.log(contador);
// alert("Aparece " + contador + " veces");

// Un cine vende boletos por diferentes precios dependiendo de la edad. Los precios
// son los siguientes:
// • Niños (menores de 12 años): $5
// • Adultos (12 a 60 años): $10
// • Mayores (más de 60 años): $7
// El cine ha vendido varios boletos. ¿Cuánto dinero ha ganado en total?
// let boletos = [
//     { edad: 8, precio: 5 },
//     { edad: 15, precio: 10 },
//     { edad: 70, precio: 7 },
//     { edad: 12, precio: 10 },
//     { edad: 5, precio: 5 }
// ];

// let boletos = [
//     { edad: 8 },
//     { edad: 15 },
//     { edad: 70 },
//     { edad: 12 },
//     { edad: 5 }
// ];

// let total = 0;

// for (let i = 0; i < boletos.length; i++) {

//     let edad = boletos[i].edad;
//     let precio;

//     if (edad < 12) {
//         precio = 5;
//     } else if (edad <= 60) {
//         precio = 10;
//     } else {
//         precio = 7;
//     }

//     total += precio;
// }

// console.log("Total ganado:", total);

//  En una lista de palabras, el bibliotecario necesita saber cuál es la palabra más
// larga en el archivo. Ayúdale a encontrarla.
// let palabras = ["manzana", "banana", "cereza", "uva", "fresa"];

// let palabras = ["manzana", "banana", "cereza", "uva", "fresa"];

// let masLarga = palabras[0];

// for (let i = 1; i < palabras.length; i++) {
//     if (palabras[i].length > masLarga.length) {
//         masLarga = palabras[i];
//     }
// }

// console.log(masLarga);





// Un coleccionista tiene una caja con varias cartas. Algunas cartas están
// numeradas del 1 al 10, pero hay algunas cartas repetidas. ¿Cuántas cartas únicas
// tiene en total?

let cartas = [1, 2, 3, 4, 2, 3, 5, 6, 7, 8, 1, 9, 10, 10];

let unicas = [];

for (let i = 0; i < cartas.length; i++) {
    if (!unicas.includes(cartas[i])) {
        unicas.push(cartas[i]);
    }
}

console.log("Cartas únicas:", unicas.length);




// Un sistema de registros almacena las horas de entrada y salida de los empleados en un arreglo. La gerencia necesita
//  saber cuántos empleados trabajaron más de 8 horas en un día determinado. 
// Ayuda a contar estos empleados. 

// let registros = [
//     { entrada: 8, salida: 17 },
//     { entrada: 9, salida: 17 },
//     { entrada: 8, salida: 15 },
//     { entrada: 7, salida: 18 },
//     { entrada: 10, salida: 20 }
// ];

// let contador = 0;

// for (let i = 0; i < registros.length; i++) {
//     let horas = registros[i].salida - registros[i].entrada;

//     if (horas > 8) {
//         contador++;
//     }
// }

// console.log("Empleados que trabajaron más de 8 horas:", contador);





//  Un vendedor de boletos tiene que contar cuántos boletos ha vendido en diferentes 
// tipos de categorías: adulto, niño y senior. El precio de los boletos varía según la 
// categoría. Ayúdanos a calcular el total recaudado por cada tipo. 


// let boletos = [
//     { categoria: "adulto", cantidad: 10, precio: 20 },
//     { categoria: "niño", cantidad: 15, precio: 10 },
//     { categoria: "senior", cantidad: 5, precio: 15 }
// ];

// let totalAdulto = 0;
// let totalNino = 0;
// let totalSenior = 0;

// for (let i = 0; i < boletos.length; i++) {

//     let categoria = boletos[i].categoria;
//     let total = boletos[i].cantidad * boletos[i].precio;

//     switch (categoria) {
//         case "adulto":
//             totalAdulto += total;
//             break;

//         case "niño":
//             totalNino += total;
//             break;

//         case "senior":
//             totalSenior += total;
//             break;
//     }
// }

// console.log("Adulto:", totalAdulto);
// console.log("Niño:", totalNino);
// console.log("Senior:", totalSenior);

