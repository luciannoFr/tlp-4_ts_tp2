import { Usuario } from "./models/ClassUsuario.js";
import { Libro } from "./models/ClassLibro.js";
import { Revista } from "./models/ClassRevista.js";

const libro = new Libro(1, "100 años de soledad", "Gabriel Garcia Marquez", true, 100, "cuento de Hadas");
const libro2 = new Libro(2, "El principito", "Soledad Pastorotti", true, 100);
const revista = new Revista (3, "magazine de moda", "Soledad Pastorotti", true, "enero 2025");
const usuario = new Usuario(1, "Lucianno Roa");

usuario.prestar(libro);
usuario.prestar(revista);

libro.mostrarInfo();
libro2.mostrarInfo();
revista.mostrarInfo();




