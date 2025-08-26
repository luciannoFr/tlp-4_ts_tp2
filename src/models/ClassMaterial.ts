import type { ItemBiblioteca } from "../interface/ItemBiblioteca.js";  
export abstract class Material implements ItemBiblioteca {
    readonly id: number;
    public titulo: string;
    public autor: string;
    protected disponible: boolean | string;
    constructor(id: number, titulo: string, autor: string, disponible: boolean | string) {
        this.id = id;
        this.titulo = titulo;
        this.autor = autor;
        this.disponible = disponible;
    }
    mostrarInfo(): void {
        console.log(`ID: ${this.id}`);
        console.log(`Titulo: ${this.titulo}`);
        console.log(`Autor: ${this.autor}`);
        console.log(`Disponible: ${this.IsDisponible}`);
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

