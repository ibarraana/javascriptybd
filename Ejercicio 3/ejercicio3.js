/*
    Ejercicio 3: filtrar números pares

    Escribe una función llamada "filtrarPares" que reciba una array de números y devuelva un nuevo array solo con números pares.

    Ejemplo:
    filtrarPares([1, 2, 3, 4, 5, 6]) // Devuelve: [2, 4, 6]

 */


function filtrarPares(arrayNumeros) {
    let numerosPares = []

    for (let i = 0; i < arrayNumeros.length; i++) 
        if (arrayNumeros[i] % 2 === 0) 
            numerosPares.push(arrayNumeros[i])                    

    return numerosPares
}


console.log(filtrarPares([1, 2, 3, 4, 5, 6]))
console.log(filtrarPares([14, 25, 35, 48, 55, 70, 72, 88, 99, 101, 120]))


    


