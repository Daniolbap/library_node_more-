//- Controller: sabe cómo llegó la petición y cómo responder por HTTP.

import { crearLibro, eliminarLibro } from "../services/booksService.js";

export async function addBook(req, res) {
  if (
    typeof req.body.title !== "string" ||
    typeof req.body.author !== "string" ||
    typeof req.body.genre !== "string"
  ) {
    return res.status(400).json({
      error: "llena bien los campos",
    });
  }

  try {
    const libro = await crearLibro(
      req.body.title,
      req.body.author,
      req.body.genre,
    );

    if (libro === null) {
      return res.status(400).json({
        error: "debes llenar todos los campos",
      });
    }

    return res.status(201).json({
      mensaje: "libro agregado",
      libro: libro,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error del servidor" });
  }
}

export async function deleteBook(req, res) {
  const id = Number(req.params.id); //params obtiene los parametros de la ruta /:id
  if (id <= 0 || Number.isInteger(id) !== true) {
    console.log("id no valida");
    return res.status(400).json({
      error: "id no válida",
    });
  }
  try {
    const libro = await eliminarLibro(id);

   
    if (libro === null) {
      return res.status(404).json({
        error: "No se encontro el libro",
      });
    }

    return res.status(200).json({
      mensaje: "libro eliminado correctamente",
      libro: libro,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Error del servidor",
    });
  }
}
