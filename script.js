import { barcelona, roma, paris, londres } from "./ciudades.js";
//Obtener los datos
let enlaces = document.querySelectorAll("a");
let tituloElemento = document.getElementById("titulo");
let subtituloElemento = document.getElementById("subtitulo");
let parrafoElemento = document.getElementById("parrafo");

//Funcion para traer la informacion correcta de ciudades.js
function obtenerContenido(enlaces) {
  let contenido = {
    Barcelona: barcelona,
    Roma: roma,
    París: paris,
    Londres: londres,
  };
  return contenido[enlaces];
}

enlaces.forEach(function (enlace) {
  enlace.addEventListener("click", function () {
    //Remover activ
    enlaces.forEach(function (enlace) {
      enlace.classList.remove("active");
    });
    //Agregar active al que corresponda
    this.classList.add("active");
    //Obtener la informacion del objeto correspondiente
    const contenido = obtenerContenido(this.textContent);
    
    tituloElemento.innerHTML = contenido.titulo;
    subtituloElemento.innerHTML = contenido.subtitulo;
    parrafoElemento.innerHTML = contenido.parrafo;
  });
});
//FIN
