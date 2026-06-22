const express = require("express");
const path = require("path");
const TareaViewModel = require("./ViewModels/TareaViewModel");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "Views")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "Views", "index.html"));
});

app.get("/api/tareas", TareaViewModel.obtenerTareas);
app.post("/api/tareas", TareaViewModel.agregarTarea);
app.put("/api/tareas/:id/completar", TareaViewModel.cambiarEstado);
app.delete("/api/tareas/:id", TareaViewModel.eliminarTarea);

app.listen(3000, () => {
    console.log("Servidor MVVM corriendo en http://localhost:3000");
});