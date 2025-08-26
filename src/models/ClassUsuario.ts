import { Material } from "./ClassMaterial.js";
import type { ItemUsuario } from "../interface/ItemUsuario.js";

export class Usuario implements ItemUsuario {
    id: number;
    nombre: string;
    constructor(id: number, nombre: string) {
        this.id = id;
        this.nombre = nombre;
    }
    prestar(material: Material): void {
        if (material.IsDisponible) {
            console.log(`El usuario ${this.nombre} ha prestado el material ${material.titulo}`);
            material.CambioDisponible = false;
        } else {
            console.log(`El material ${material.titulo} no esta disponible`);
        }
    }
}

