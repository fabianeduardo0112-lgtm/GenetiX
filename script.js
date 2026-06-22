function calcularCruze() {
    // 1. Obtener los genes seleccionados
    const genMadre = document.getElementById("madre").value; // Ej: "Aa"
    const genPadre = document.getElementById("padre").value; // Ej: "aa"

    // 2. Separar los alelos individuales
    const m1 = genMadre[0];
    const m2 = genMadre[1];
    const p1 = genPadre[0];
    const p2 = genPadre[1];

    // 3. Mostrar las letras de los padres en las cabeceras de la tabla
    document.getElementById("p-alelo1").innerText = p1;
    document.getElementById("p-alelo2").innerText = p2;
    document.getElementById("m-alelo1").innerText = m1;
    document.getElementById("m-alelo2").innerText = m2;

    // 4. Hacer las combinaciones de las 4 casillas (Siempre la mayúscula primero por orden visual)
    const c1 = ordenarCombinacion(m1 + p1);
    const c2 = ordenarCombinacion(m1 + p2);
    const c3 = ordenarCombinacion(m2 + p1);
    const c4 = ordenarCombinacion(m2 + p2);

    // 5. Inyectar los resultados en las celdas de la tabla HTML
    document.getElementById("c1").innerText = c1;
    document.getElementById("c2").innerText = c2;
    document.getElementById("c3").innerText = c3;
    document.getElementById("c4").innerText = c4;

    // 6. Calcular Porcentajes de Fenotipo (Ojos Marrones vs Azules)
    const combinaciones = [c1, c2, c3, c4];
    let marronContador = 0;
    let azulContador = 0;

    combinaciones.forEach(gen => {
        // Si tiene al menos una 'A' mayúscula, los ojos serán marrones (Dominante)
        if (gen.includes('A')) {
            marronContador++;
        } else {
            azulContador++;
        }
    });

    // Cada casilla de las 4 equivale al 25%
    document.getElementById("f-marron").innerText = (marronContador * 25) + "%";
    document.getElementById("f-azul").innerText = (azulContador * 25) + "%";
}

// Función auxiliar para que "aA" se muestre siempre ordenado como "Aa"
function ordenarCombinacion(str) {
    if (str === "aA") return "Aa";
    return str;
}
