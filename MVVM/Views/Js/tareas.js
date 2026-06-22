const API_URL = "/api/tareas";

const formTarea = document.getElementById("formTarea");
const inputDescripcion = document.getElementById("descripcion");
const listaTareas = document.getElementById("listaTareas");

// =======================
// VIEWMODEL DEL FRONT
// =======================

const tareaViewModel = {
    tareas: [],

    async cargar() {
        const respuesta = await fetch(API_URL);
        this.tareas = await respuesta.json();
        this.notificarVista();
    },

    async agregar(descripcion) {
        await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ descripcion })
        });

        await this.cargar();
    },

    async cambiarEstado(id) {
        await fetch(`${API_URL}/${id}/completar`, {
            method: "PUT"
        });

        await this.cargar();
    },

    async eliminar(id) {
        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        await this.cargar();
    },

    notificarVista() {
        mostrarTareas(this.tareas);
    }
};

// =======================
// VIEW
// =======================

function mostrarTareas(tareas) {
    listaTareas.innerHTML = "";

    if (tareas.length === 0) {
        listaTareas.innerHTML = "<p>No hay tareas registradas.</p>";
        return;
    }

    tareas.forEach(tarea => {
        const div = document.createElement("div");
        div.className = "tarea";

        div.innerHTML = `
            <span class="${tarea.claseCss}">
                ${tarea.descripcion}
                <small>(${tarea.textoEstado})</small>
            </span>

            <div class="acciones">
                <button onclick="tareaViewModel.cambiarEstado(${tarea.id})">
                    ${tarea.textoBoton}
                </button>

                <button onclick="tareaViewModel.eliminar(${tarea.id})">
                    Eliminar
                </button>
            </div>
        `;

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

    await tareaViewModel.agregar(descripcion);

    inputDescripcion.value = "";
});

tareaViewModel.cargar();