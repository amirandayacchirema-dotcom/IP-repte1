<!DOCTYPE html>

// ERROR 1: Error de codi
try {
    let numero = 10;
    let resultat = numero / 0;

    if (!isFinite(resultat)) {
        throw new Error("No es pot dividir un número entre zero.");
    }

} catch (error) {
    console.error("ERROR DE CODI:", error.message);

    // Missatge per a l'aplicació
    alert("S'ha produït un error en realitzar l'operació. Torna-ho a provar.");
}


// ERROR 2: Opció incorrecta
try {
    let opcio = prompt("Selecciona una opció (1, 2 o 3):");

    if (!["1", "2", "3"].includes(opcio)) {
        throw new Error("L'opció seleccionada no és vàlida.");
    }

} catch (error) {
    console.error("ERROR D'OPCIÓ:", error.message);

    // Missatge per a l'aplicació
    alert("Opció no vàlida. Selecciona 1, 2 o 3.");
}
```
