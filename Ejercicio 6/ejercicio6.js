/*
    Ejercicio 6: Filtrar objetos por propiedad

    Escribe una función llamada "filtrarPorEdad" que reciba un array
    de objetos con la estructura "[nombre, edad]" y devuelva solo
    aquellos con edad mayor o igual a 10.

    Ejemplo de uso:

    const persona = [ 
        { nombre: "Juan", edad: 16 },
        { nombre: "Ana", edad: 22 },
        { nombre: "Carlos", edad: 18 }
        { nombre: "Luis", edad: 15 }
    ]
 */

function filtrarPorEdad(personas) {

    let objetosPersonas = []

    for (let i = 0; i < personas.length; i++) 
        if (personas[i].edad >= 10) 
            objetosPersonas.push(personas[i])     
    
    return objetosPersonas
}

// Ejemplo de uso
const personas = [ 
    { nombre: "Juan", edad: 16 },
    { nombre: "Ana", edad: 22 },
    { nombre: "Carlos", edad: 18 },
    { nombre: "Luis", edad: 15 }
]

console.log(filtrarPorEdad(personas))