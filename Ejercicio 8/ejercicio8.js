/*
    Ejercicio 8: Agrupar personas por ciudad

    Crea una función "agruparPorCiudad" que reciba un array de objetos
    con la estructura "{nombre, ciudad}" y retorne un objeto donde las 
    claves sean las ciudades y los valores sean arrays de las personas
    de cada ciudad.

    Ejemplo de uso:

    const personas = [
        { nombre: "Juan", ciudad: "Madrid" },
        { nombre: "Ana", ciudad: "Barcelona" },
        { nombre: "Carlos", ciudad: "Madrid" },
        { nombre: "Luis", ciudad: "Sevilla" },
        { nombre: "Elena", ciudad: "Barcelona" }
    ];

    console.log(agruparPorCiudad(personas));
    // {
    //     Madrid: ["Juan", "Carlos"],   
    //     Barcelona: ["Ana", "Elena"],
    //     Valencia: ["Luis"]
    // }
 */

function agruparPorCiudad(personas) {
    const resultado = {}

    for (const persona of personas) {
        const { nombre, ciudad } = persona
        if (!resultado[ciudad]) 
            resultado[ciudad] = []
        
        resultado[ciudad].push(nombre)
    }
    return resultado
}

// Ejemplo de uso
const personas = [
    { nombre: "Juan", ciudad: "Madrid" },
    { nombre: "Ana", ciudad: "Barcelona" },
    { nombre: "Carlos", ciudad: "Madrid" },
    { nombre: "Luis", ciudad: "Sevilla" },
    { nombre: "Elena", ciudad: "Barcelona" }
];

console.log(agruparPorCiudad(personas));
