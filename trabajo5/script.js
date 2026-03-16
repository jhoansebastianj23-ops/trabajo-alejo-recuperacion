const input = document.getElementById("tareaInput");
const boton = document.getElementById("agregarBtn");
const lista = document.getElementById("listaTareas");

const total = document.getElementById("total");
const completadas = document.getElementById("completadas");
const pendientes = document.getElementById("pendientes");

boton.addEventListener("click", agregarTarea);

function agregarTarea(){

let texto = input.value.trim();

if(texto === ""){
alert("No puedes agregar una tarea vacía");
return;
}

let li = document.createElement("li");

let span = document.createElement("span");
span.textContent = texto;

let botones = document.createElement("div");
botones.classList.add("botones");

let btnCompletar = document.createElement("button");
btnCompletar.textContent = "Completar";

let btnEliminar = document.createElement("button");
btnEliminar.textContent = "Eliminar";

btnCompletar.addEventListener("click", function(){

li.classList.toggle("completada");

actualizarContador();

});

btnEliminar.addEventListener("click", function(){

li.remove();

actualizarContador();

});

botones.appendChild(btnCompletar);
botones.appendChild(btnEliminar);

li.appendChild(span);
li.appendChild(botones);

lista.appendChild(li);

input.value="";

actualizarContador();

}

function actualizarContador(){

let tareas = document.querySelectorAll("#listaTareas li");
let completadasLista = document.querySelectorAll(".completada");

total.textContent = tareas.length;
completadas.textContent = completadasLista.length;
pendientes.textContent = tareas.length - completadasLista.length;

}