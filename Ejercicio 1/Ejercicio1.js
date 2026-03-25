/*
    Ejercicio 1: Clase Circulo

    Crear una clase llamada circulo que reciba un radio en su contructor y tenga dos metodos:

    - area(): Retorna el area del circulo (area = pi * radio^2)
    - perimetro(): Retorna el perimetro del circulo (perimetro = 2 * pi * radio)
 */

class Circulo {
    constructor(radio) {
        this.radio = radio
    }

    area() {
        return Math.PI * Math.pow(this.radio, 2)  // PI * Radio^2
    }

    perimetro() {
        return 2 * Math.PI * this.radio  // 2 * PI * Radio
    }
}


// Ejemplo de uso
const circulo1 = new Circulo(5);
console.log("Area del circulo:", (circulo1.area()).toFixed(2));  // Redondear a 2 decimales
console.log("Perimetro del circulo:", (circulo1.perimetro()).toFixed(2));  // Redondear a 2 decimales