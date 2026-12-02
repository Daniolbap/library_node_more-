
import db from "../db.js"; // ../ subir una carpeta
import {
  prepararLibro,
  comprobarLibroAutor,
} from "../utils.js";



 
    async function addBook (req, res) {
 
  if( typeof req.body.title !== "string" || typeof req.body.author !== "string" || typeof req.body.genre  !== "string"  ){
     return res.status(400).json({
      error: "llena bien los campos",
    });
  }
   const libro = prepararLibro(req.body.title, req.body.author, req.body.genre);

  if (!comprobarLibroAutor(libro)) {
    return res.status(400).json({
      error: "debes llenar los campos",
    });
  }

  try {
    const result = await db.query(
      "INSERT INTO books (title, author, genre) VALUES ($1, $2, $3) RETURNING *",
      [libro.title, libro.author, libro.genre],
    );

    return res.status(201).json({
      mensaje: "libro agregado",
      libro: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error del servidor" });
  }


}

