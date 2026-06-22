const TareaModel = require("../Models/TareaModel");

class TareaViewModel {
    static async obtenerTareas(req, res) {
        const tareas = await TareaModel.obtenerTodas();

        const tareasPreparadas = tareas.map(tarea => ({
            id: tarea.id,
            descripcion: tarea.descripcion,
            completada: tarea.completada,
            textoEstado: tarea.completada ? "Completada" : "Pendiente",
            textoBoton: tarea.completada ? "Marcar pendiente" : "Completar",
            claseCss: tarea.completada ? "completada" : ""
        }));

        res.json(tareasPreparadas);
    }

    static async agregarTarea(req, res) {
        const { descripcion } = req.body;

        if (descripcion && descripcion.trim() !== "") {
            await TareaModel.crear(descripcion);
        }

        res.json({ mensaje: "Tarea agregada" });
    }

    static async cambiarEstado(req, res) {
        const { id } = req.params;

        await TareaModel.cambiarEstado(id);

        res.json({ mensaje: "Estado actualizado" });
    }

    static async eliminarTarea(req, res) {
        const { id } = req.params;

        await TareaModel.eliminar(id);

        res.json({ mensaje: "Tarea eliminada" });
    }
}

module.exports = TareaViewModel;