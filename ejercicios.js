import { parse } from 'path';
import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

 rl.question("Ingrese un número: ", (n1) => {
       rl.question("Ingrese otro número: ", (n2) => {
         let n1= parseFloat(n1);
         let n2= +parseFloat(n2);
         console.log("El resultado de la suma es: ",suma);
         rl.close();
     });
 });


rl.question("Ingrese una temperatura en grados Celsius: ", (celsius) => {
     let temparse= parseFloat(celsius);
     let fahrenheit = (celsius * 9/5) + 32;
     console.log(`La temperatura en grados Fahrenheit es: ${fahrenheit}`);

    rl.close();
 });


// Crea un programa en Node.js que solicite al usuario tres notas (pueden serdecimales). El programa debe calcular el promedio de las tres notas y mostrar elresultado en consola.
 rl.question("Ingrese la primera nota: ", (nota1) => {
     rl.question("Ingrese la segunda nota: ", (nota2) => {
         rl.question("Ingrese la tercera nota: ", (nota3) => {
             let n1 = parseFloat(nota1);
             let n2 = parseFloat(nota2);
             let n3 = parseFloat(nota3);
             let promedio = (n1 + n2 + n3) / 3;
             console.log(`El promedio de las notas es: ${promedio}`);
             rl.close();
         });
     });
 });

// //solicitar una cantidad de kilometros y convertir a millas sabiendo que 1km= 0.621371mi. Muestra el resultado con dos decimales. 
 rl.question("Ingrese la cantidad de kilómetros: ", (kilometros) => {
     let km = parseFloat(kilometros);
     let millas = km * 0.621371;
     console.log(`La cantidad de millas es: ${millas.toFixed(2)}`);
     rl.close();
 });


//Crea un programa en Node.js que permita calcular el costo total de una compra. Elprograma debe: Solicitar al usuario el precio unitario de un producto (puede serdecimal), solicitar la cantidad de productos comprados (entero). Calcular el costototal multiplicando el precio unitario por la cantidad.
rl.question("Ingrese el precio unitario del producto: ", (precioUnitario) => {
    rl.question("Ingrese la cantidad de productos comprados: ", (cantidad) => {
        let precio = parseFloat(precioUnitario);
        let cantidadProductos = parseInt(cantidad);
        let costoTotal = precio * cantidadProductos;
        console.log(`El costo total de la compra es: ${costoTotal.toFixed(2)}`);
        rl.close();
    });
});