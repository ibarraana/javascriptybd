/*
    Ejercicio 4: Método "promedio" en una clase "Estudiante"

    Crea una clase "Estudiante" que reciba un nombre y un array de calificaciones en su constructor. Agrega un método 
    "promedio" que calcule el promedio de las calificaciones 
*/


class Estudiante {
    constructor(nombre, calificaciones) {
        this.nombre = nombre;
        this.calificaciones = calificaciones;
    }

    promedio() {
        let sumatoriaNotas = 0

        for (let i = 0; i < this.calificaciones.length; i++) {
            sumatoriaNotas += this.calificaciones[i]
        }

        return sumatoriaNotas / this.calificaciones.length
    }
}

let estudiante = new Estudiante("Ana", [5, 8, 10, 9, 4]);
console.log("El promedio de " + estudiante.nombre + " es: " + estudiante.promedio());


