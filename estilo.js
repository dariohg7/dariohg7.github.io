//Modo noche
let boton2 = document.getElementById("botonNoche");
let cajaOscura = document.getElementById("noche");
boton2.addEventListener('click', () => {
    cajaOscura.setAttribute("class", "modoNoche")
});
console.log("click");

//Modo día
let boton3 = document.getElementById("botonDia");
boton3.addEventListener('click', () => {
    cajaOscura.setAttribute("class", "modoDia")
});

//Eventos
let clk = document.getElementById("boton");
boton.addEventListener('click', () => {
    alert('Datos guardados');
});

//Proyecto
let clik = document.getElementById("A");
boton.addEventListener('click', () => {
    alert('Respuesta seleccionada');
});

//Proyecto
let clck = document.getElementById("B");
boton.addEventListener('click', () => {
    alert('Respuesta seleccionada');
});