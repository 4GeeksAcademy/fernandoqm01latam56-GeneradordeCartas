import "bootstrap";
import "./style.css";



// let generarNumero = () => {
//   let numeros = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
//   let iNumeros = Math.floor(Math.random() * numeros.length);
//   return numeros[iNumeros];
// }

// let generarSuit = () => {
//   let suit = ["♦", "♥", "♠", "♣"];
//   let iSuit = Math.floor(Math.random() * suit.length);
//   return suit[iSuit];
// }
// if (randomIcono == "diamante" || randomIcono == "corazon") {
//   icono.style.color = "red"

// }
// let numero =  document.querySelector(".number");
// let icono =  document.querySelector(".icons");

// let randomNumero = generarNumero();
// let randomIcono =  generarSuit();

window.onload = () => {
  let suit = ["♦", "♥", "♠", "♣"];
  let numeros = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];

  let randomNumero = numeros[Math.floor(Math.random() * numeros.length)];
  let randomSuit = suit[Math.floor(Math.random() * suit.length)];
  

  let numerosCarta = document.querySelector(".number")
  let iconosCarta = document.querySelector(".icons")
  let iconosCarta2 = document.querySelector(".icons2")

  if (randomSuit == "♦" || randomSuit == "♥") {
    iconosCarta.style.color = "red"
    iconosCarta2.style.color = "red"

  }
  numerosCarta.innerHTML = randomNumero
  iconosCarta.innerHTML = randomSuit
  iconosCarta2.innerHTML = randomSuit
};
