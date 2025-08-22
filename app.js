const nombre = prompt("¿Cuál es tu nombre completo?");
let edad = Number(prompt("¿Cuál es tu edad?")); 
const ocupacion = prompt("¿Cuál es tu ocupación?");

edad = Number(prompt("Ingresa de nuevo tu edad")); 

if (edad >= 18) {
    console.log(edad, nombre, ocupacion);
} else {
    alert("Nonono");
    throw new Error("Edad insuficiente");
}

function crearPerfil(nombre, edad, ocupacion) {
    if (nombre === null || nombre.trim() === "") {
        alert("Tu nombre pls");
        throw new Error("no puedo seguiiir hasta que me digas tu nombreeee");
    }
    
    let mensaje = "Hola, " + nombre + ". Tienes " + edad + " años y eres un/a " + ocupacion + ".";
    console.log(mensaje);
    return mensaje;
}

let persona = crearPerfil(nombre, edad, ocupacion);
console.log(persona);

const hobbies = []; 

for (let i = 1; i <= 3; i++) {
  let hobbie = prompt(`¿Cuál es tu hobbie #${i}?`);
  hobbies.push(hobbie);
}

hobbies.forEach((hobbie, index) => {
  console.log(`Hobbie ${index + 1}: ${hobbie}`);
});
