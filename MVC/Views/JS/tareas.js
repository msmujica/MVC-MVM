const API_URL = "/api/tareas";

const formTarea = document.getElementById("formTarea");
const inputDescripcion = document.getElementById("descripcion");
const listaTareas = document.getElementById("listaTareas");

async function cargarTareas() {
    const respuesta = await fetch(API_URL);
    const tareas = await respuesta.json();

    mostrarTareas(tareas);
}

function mostrarTareas(tareas) {
    listaTareas.innerHTML = "";

    if (tareas.length === 0) {
        listaTareas.innerHTML = "<p>No hay tareas registradas.</p>";
        return;
    }

    tareas.forEach(tarea => {
        const div = document.createElement("div");
        div.className = "tarea";

        const span = document.createElement("span");
        span.textContent = tarea.descripcion;

        if (tarea.completada) {
            span.classList.add("completada");
        }

        const acciones = document.createElement("div");
        acciones.className = "acciones";

        const btnCompletar = document.createElement("button");
        btnCompletar.textContent = tarea.completada ? "Pendiente" : "Completar";
        btnCompletar.addEventListener("click", () => cambiarEstado(tarea.id));

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.addEventListener("click", () => eliminarTarea(tarea.id));

        acciones.appendChild(btnCompletar);
        acciones.appendChild(btnEliminar);

        div.appendChild(span);
        div.appendChild(acciones);

        listaTareas.appendChild(div);
    });
}

formTarea.addEventListener("submit", async function(event) {
    event.preventDefault();

    const descripcion = inputDescripcion.value.trim();

    if (descripcion === "") {
        alert("Debés escribir una tarea.");
        return;
    }

    await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ descripcion })
    });

    inputDescripcion.value = "";

    cargarTareas();
});

async function cambiarEstado(id) {
    await fetch(`${API_URL}/${id}/completar`, {
        method: "PUT"
    });

    cargarTareas();
}

async function eliminarTarea(id) {
    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    cargarTareas();
}

cargarTareas();