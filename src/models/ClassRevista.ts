import { Material } from "./ClassMaterial.js";

export class Revista extends Material {
    private edicion: string;
    constructor(id: number, titulo: string, autor: string, disponible: boolean, edicion: string) {
        super(id, titulo, autor, disponible);
        this.edicion = edicion;
    }
    mostrarInfo(): void {
        console.log(`ID: ${this.id}`);
        console.log(`Titulo: ${this.titulo}`);
        console.log(`Autor: ${this.autor}`);
        console.log(`Disponible: ${this.IsDisponible}`);
        console.log(`Edicion: ${this.edicion}`);
    }
    get IsDisponible(): boolean | string {
        if (this.disponible === true) {
            return "disponible";
        } else {
            return "no disponible";
        }
    }
    set CambioDisponible(disponible: boolean) {
        if (disponible) {
            this.disponible = true;
        } else {
            this.disponible = false;
        }
    }
}