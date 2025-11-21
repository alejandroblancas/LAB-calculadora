function sumar() {
    // Se piden los números al usuario con prompt y con parseFloat se convierten a decimales.
    let num1 = parseFloat(prompt("Ingresa el primer número:"));
    let num2 = parseFloat(prompt("Ingresa el segundo número:"));

    // isNaN es una funcion ya establecida que verifica que el valor agregado sea un numero, de no ser asi 
    if (isNaN(num1) || isNaN(num2)) {
        return "Error: Por favor, ingresa números válidos.";
    }
    // Se agrega una variable mas llamada resultado para hacer la operacion de las variables num1 y num2 
    let resultado = num1 + num2;
    // Se devuelve la variable resultado concatenado con un texto para hacer saber a que se refiere dicho resultado basado en la operacion
    return "El resultado es: " +resultado;
}
    //Para las 3 siguientes funciones, la sintaxis y logica es la misma a excepcion de los operadores utilizados para realizar la resta, multiplicacion y division.
function restar() {
    let num1 = parseFloat(prompt("Ingresa el primer número: "));
    let num2 = parseFloat(prompt("Ingresa el segundo número: "));

    if (isNaN(num1) || isNaN(num2)) {
        return "Error: Por favor, ingresa números válidos.";
    }

    let resultado = num1 - num2;
    return "El resultado es: " +resultado;
}

function multiplicar() {
    let num1 = parseFloat(prompt("Ingresa el primer número: "));
    let num2 = parseFloat(prompt("Ingresa el segundo número: "));

    if (isNaN(num1) || isNaN(num2)) {
        return "Error: Por favor, ingresa números válidos.";
    }

    let resultado = num1 * num2;
    return "El resultado es: " +resultado;
}

function dividir() {
    let num1 = parseFloat(prompt("Ingresa el dividendo: "));
    let num2 = parseFloat(prompt("Ingresa el divisor: "));

    if (isNaN(num1) || isNaN(num2)) {
        return "Error: Por favor, ingresa números válidos.";
    }

    // Se agrega una comprobación igualando a 0 para mandar un error en caso de que se pretenda realizar una operacion sobre 0
    if (num2 === 0) {
        return "Error: No se puede dividir por cero.";
    }

    let resultado = num1 / num2;
    return "El resultado es: " +resultado;
}

function calculo() {
    // Se pide al usuario que elija una opción
    let operacion = prompt("Elige la operación que deseas realizar:\n1. Sumar\n2. Restar\n3. Multiplicar\n4. Dividir");

    let resultadoFinal = "";

    // Se utiliza if / else if para ejecutar la función elegida
    // Se agrego el simbolo el operador logico OR mediante || para que el usuario elija entre ingresar la opcion con numero o string 
    //toLowerCase realiza la funcion de convertir las letras de la variable operacion en minusculas para devolver un nuevo string y no exista fallo a la hora de escribir la opcion 
    if (operacion === "1" || operacion.toLowerCase() === "sumar") {
        resultadoFinal = sumar();
    } else if (operacion === "2" || operacion.toLowerCase() === "restar") {
        resultadoFinal = restar();
    } else if (operacion === "3" || operacion.toLowerCase() === "multiplicar") {
        resultadoFinal = multiplicar();
    } else if (operacion === "4" || operacion.toLowerCase() === "dividir") {
        resultadoFinal = dividir();
    } else {
        resultadoFinal = "Error: Opción de operación no válida.";
    }

    // Se muestra el resultado de la operación seleccionada
    alert(resultadoFinal);
}
// Se manda a llamar a la funcion calculo
 calculo();