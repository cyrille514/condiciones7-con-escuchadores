
// 1. Escuchador para el campo Dividendo 
document.getElementById('dividendo').addEventListener('input', () => {
    const resultadoDiv = document.getElementById('resultado');
    resultadoDiv.innerText = "";
    resultadoDiv.className = "hidden";
});

// 2. Escuchador para el campo Divisor 
document.getElementById('divisor').addEventListener('input', () => {
    const resultadoDiv = document.getElementById('resultado');
    resultadoDiv.innerText = "";
    resultadoDiv.className = "hidden"; 
});

// 3. Escuchador maestro para el botón Calcular (Evento click)
document.getElementById('btnCalcular').addEventListener('click', () => {
    
    // Capturar los elementos de la interfaz por su ID
    const dividendoInput = document.getElementById('dividendo');
    const divisorInput = document.getElementById('divisor');
    const resultadoDiv = document.getElementById('resultado');

    // Convertir los valores capturados a números enteros
    const dividendo = parseInt(dividendoInput.value, 10);
    const divisor = parseInt(divisorInput.value, 10);

    // Preparar el contenedor de resultados (limpiar clases y hacerlo visible)
    resultadoDiv.className = "mt-6 text-center font-medium p-3 rounded-lg block";

    // VALIDACIÓN DIRECTA 1: Campos vacíos
    if (isNaN(dividendo) || isNaN(divisor)) {
        resultadoDiv.innerText = "Por favor, introduce ambos números.";
        resultadoDiv.classList.add('bg-yellow-100', 'text-yellow-800');
        return; // Detiene la ejecución
    }

    // VALIDACIÓN DIRECTA 2: Rango del divisor (entre 2 y 7)
    if (divisor < 2 || divisor > 7) {
        resultadoDiv.innerText = "Error: El divisor debe estar comprendido entre 2 y 7.";
        resultadoDiv.classList.add('bg-red-100', 'text-red-800');
        return;
    }

    // LÓGICA DIRECTA: Comprobar si es múltiplo usando el operador de módulo (%)
    if (dividendo % divisor === 0) {
        resultadoDiv.innerText = `¡Sí! El número ${dividendo} es múltiplo de ${divisor}.`;
        resultadoDiv.classList.add('bg-green-100', 'text-green-800');
    } else {
        resultadoDiv.innerText = `No. El número ${dividendo} NO es múltiplo de ${divisor}.`;
        resultadoDiv.classList.add('bg-orange-100', 'text-orange-800');
    }
});
