const mysql = require("mysql2/promise");

const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
};

class TareaModel {
    static async conectar() {
        return await mysql.createConnection(dbConfig);
    }

    static async obtenerTodas() {
        const db = await this.conectar();

        const [tareas] = await db.execute(
            "SELECT * FROM tareas ORDER BY id DESC"
        );

        await db.end();

        return tareas;
    }

    static async crear(descripcion) {
        const db = await this.conectar();

        await db.execute(
            "INSERT INTO tareas (descripcion) VALUES (?)",
            [descripcion]
        );

        await db.end();
    }

    static async cambiarEstado(id) {
        const db = await this.conectar();

        await db.execute(
            "UPDATE tareas SET completada = NOT completada WHERE id = ?",
            [id]
        );

        await db.end();
    }

    static async eliminar(id) {
        const db = await this.conectar();

        await db.execute(
            "DELETE FROM tareas WHERE id = ?",
            [id]
        );

        await db.end();
    }
}

module.exports = TareaModel;