function calcularFactorialFinal() {
    let numero;
    let entradaValida = false;

    do {
        const entrada = prompt("Introduce un número entero no negativo:");

        numero = Number(entrada);

        if (Number.isInteger(numero) && numero >= 0) {
            entradaValida = true;
        } else {
            alert("ERROR: Entrada no válida. Por favor, introduce un número entero no negativo.");
        }
    } while (!entradaValida);

    const resultadoFactorial = calcularFactorial(numero);

    const mensaje = `El factorial de ${numero} es: ${resultadoFactorial}`;

    alert(mensaje);
}

function calcularFactorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    }

    let factorial = 1;
    for (let i = 2; i <= n; i++) {
        factorial *= i;
    }
    return factorial;
}

calcularFactorialFinal();