//Repository: Ejecuta el SQL y devuelve el registro.
import db from "../db.js";
export async function insertarQLibro(libro) {
  const result = await db.query(
    "INSERT INTO books (title, author, genre) VALUES ($1, $2, $3) RETURNING *",
    [libro.title, libro.author, libro.genre],
  );
  return result.rows[0];
}

export async function eliminarQLibro(id) {
  const result = await db.query("DELETE FROM books WHERE id = $1 RETURNING *", [
    id,
  ]);
  return result.rows[0] ?? null;
  //- Si el valor de la izquierda es null o undefined, devuelve el valor de la derecha.
  //Si el valor de la izquierda tiene cualquier otro valor, devuelve el valor de la izquierda.
}
