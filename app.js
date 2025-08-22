const nombre = prompt("¿Cuál es tu nombre completo?")
let edad = Number(prompt("¿Cuál es tu edad?")) // conversión explícita a número
let ocupacion = prompt("¿Cuál es tu ocupación?")

edad = Number(prompt("Ingresa de nuevo tu edad")) // mantenerla como número

if (edad >= 18) {
    console.log(edad, nombre, ocupacion)
} else {
    alert("Nonono")
    throw new Error("Edad insuficiente")
}


function crearPerfil(nombre, edad, ocupacion) {
    // Verificar que el nombre no esté vacío o sea null
    if (nombre === null || nombre === "") {
        alert("Tu nombre pls");
        throw new Error("no puedo seguiiir hasta que me digas tu nombreeee");
    }
    
    // Construir el mensaje con concatenación
    let mensaje = "Hola, " + nombre + ". Tienes " + edad + " años y eres un/a " + ocupacion + ".";

    // Mostrarlo en consola
    console.log(mensaje);

    // Devolver el mensaje
    return mensaje;
}

let nombreValido = crearPerfil(nombre, edad, ocupacion)

console.log(crearPerfil(nombre, edad, ocupacion))


