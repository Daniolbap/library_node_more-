//Service: sabe cómo realizar la operación de crear un libro.
import { prepararLibro, comprobarLibroAutor } from "../utils.js";
import {insertarQLibro,eliminarQLibro} from "../repositories/booksRepository.js";

export async function crearLibro(title, author, genre) {
  const libro = prepararLibro(title, author, genre);
   if (!comprobarLibroAutor(libro)) {
    return null;
  }
  return insertarQLibro(libro);
}

export async function eliminarLibro(id){
    return eliminarQLibro(id);
}