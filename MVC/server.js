const express = require("express");
const path = require("path");
const TareaController = require("./Controllers/TareaController");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "views")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.get("/api/tareas", TareaController.listar);
app.post("/api/tareas", TareaController.crear);
app.put("/api/tareas/:id/completar", TareaController.cambiarEstado);
app.delete("/api/tareas/:id", TareaController.eliminar);

app.listen(3000, () => {
    console.log("Servidor MVC corriendo en http://localhost:3000");
});