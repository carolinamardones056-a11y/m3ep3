const n1 = parseFloat(prompt("Ingresa nota 1:"));
const n2 = parseFloat(prompt("Ingresa nota 2:"));
const n3 = parseFloat(prompt("Ingresa nota 3:"));
const promedio = (n1 + n2 + n3) /3;
let mensaje = "";
if (promedio >= 6.0) {mensaje = `¡Excelente! Tienes promedio ${promedio.toFixed(1)}`;
console.log(`¡Excelente! Tienes promedio ${promedio.toFixed(1)}`);
} else if (promedio >= 5.0) { mensaje = `Tienes promedio ${promedio.toFixed(1)}. ¡Sigue adelante puedes mejorar!`;}
else if (promedio >= 4.0) { mensaje = `Tienes promedio ${promedio.toFixed(1)}. Debes esforzarte más`;}
else { mensaje = `Has reprobado con promedio ${promedio.toFixed(1)}`;}

console.log(mensaje);
window.alert(mensaje);
document.write(mensaje);
