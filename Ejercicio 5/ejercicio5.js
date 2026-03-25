/*

    Ejercicio 5: Contar ocurrencias de un array

    Crea una función llamada "contarOcurrencias" que reciba un array
    y un valor, y retorne cuántas veces aparece ese valor en el array

    Ejemplo de uso:
    console.log(contarOcurrencias([1, 2, 3, 1, 4], 1)); // 3
    console.log(contarOcurrencias(['a', 'b', 'a', 'c', 'a'], 'a')); // 3
*/

function contarOcurrencias(array, valor) {
    let contador = 0

    for (let i = 0; i < array.length; i++) 
        if (array[i] === valor)
            contador++       

    return contador
}


console.log(contarOcurrencias([1, 2, 3, 1, 4], 1)); // 2
console.log(contarOcurrencias(['a', 'b', 'a', 'c', 'a'], 'a')); // 3