function sumarNumeros(arr) {
    let suma = 0;

    for (let i = 0; i < arr.length; i++) {
        const numero = arr[i];
        console.log(`Sumando: ${numero}`);
        
        if (numero > 0) {
            suma = numero;  // ❌ ERROR LÓGICO: debería ser suma += numero
        }
    }

    console.log("Resultado final:", suma);
    return suma;
}

const numeros = [5, 3, -2, 8, -1, 4];
sumarNumeros(numeros);
