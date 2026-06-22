const TareaModel = require("../Models/TareaModel");

class TareaController {
    static async listar(req, res) {
        const tareas = await TareaModel.obtenerTodas();
        res.json(tareas);
    }

    static async crear(req, res) {
        const { descripcion } = req.body;

        if (descripcion && descripcion.trim() !== "") {
            await TareaModel.crear(descripcion);
        }

        res.json({ mensaje: "Tarea creada correctamente" });
    }

    static async cambiarEstado(req, res) {
        const { id } = req.params;

        await TareaModel.cambiarEstado(id);

        res.json({ mensaje: "Estado actualizado correctamente" });
    }

    static async eliminar(req, res) {
        const { id } = req.params;

        await TareaModel.eliminar(id);

        res.json({ mensaje: "Tarea eliminada correctamente" });
    }
}

module.exports = TareaController;