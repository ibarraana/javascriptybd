/*

    Ejercicio 2: Función "mayorQue"

    Escribe una función llamada "mayorQue" que reciba dos numeros y retorne cual es el mayor. Si son iguales, debe devolver
    "son iguales".

    Ejemplo de uso:
    mayorQue(10, 5); // Devuelve: 10
    mayorQue(3, 8); // Devuelve: 8
    mayorQue(7, 7); // Devuelve: "son iguales"
 */

function mayorQue(num1, num2) {    
    let resultado

    if(num1 > num2) 
        resultado = num1
    else if(num2 > num1)
        resultado = num2
    else resultado = "son iguales"

    return resultado
}

console.log(mayorQue(10, 5));
console.log(mayorQue(3, 8));
console.log(mayorQue(7, 7));

