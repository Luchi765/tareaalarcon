
function cambiarColorH1(color) {
  document.getElementById("titulo").className = color;
}

function cambiarTamañoParrafo(tamaño) {
  document.getElementById("parrafo").className = tamaño;
}

function cambiarFondoCaja(fondo) {
  document.querySelector(".caja").className = "caja " + fondo;
}

function resaltarH2() {
  document.getElementById("subtitulo").classList.add("resaltar");
}
function quitarResaltarH2() {
  document.getElementById("subtitulo").classList.remove("resaltar");
}

function verificarActiva() {
  let div = document.getElementById("contenedor");
  if (div.classList.contains("activa")) {
    console.log("El div YA tiene la clase activa");
  } else {
    console.log("El div NO tiene la clase activa");
  }
}

function cambiarColorMensaje(color) {
  document.getElementById("mensaje").className = color;
}

function cambiarTamañoH3(tamaño) {
  document.getElementById("titulo3").className = tamaño;
}

function estilizarCuadro() {
  let cuadro = document.querySelector(".cuadro");
  cuadro.style.backgroundColor = "black";
  cuadro.style.color = "white";
  cuadro.style.padding = "20px";
}

function moverMovible(px) {
  let movible = document.querySelector(".movible");
  movible.style.marginLeft = px + "px";
}