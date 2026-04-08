let edad = parseInt(prompt("Introduce tu edad:"));
let nivel = prompt("Introduce tu nivel (junior, mid, senior):").toLowerCase();
let numFav = parseInt(prompt("Introduce tu número favorito:"));

let letra;
if (edad < 18) {
    letra = "X";
} else if (edad >= 18 && edad <= 35) {
    letra = "A";
} else if (edad >= 36 && edad <= 60) {
    letra = "B";
} else {
    letra = "C";
}

let numero1;
switch (nivel) {
    case "junior":
        numero1 = 1;
        break;
    case "mid":
        numero1 = 2;
        break;
    case "senior":
        numero1 = 3;
        break;
    default:
        numero1 = 0;
}

let numero2;
if (numFav % 2 === 0) {
    numero2 = numFav * 2;
} else {
    numero2 = numFav + 5;
}

let codigoFinal = letra + numero1 + numero2;

alert("Código para abrir el candado: " + codigoFinal);
console.log("Código final: " + codigoFinal);