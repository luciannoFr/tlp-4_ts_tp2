import { Material } from "./ClassMaterial.js";

export class Libro extends Material {
    private paginas: number;
    private genero?: string | undefined;
    constructor(id: number, titulo: string, autor: string, disponible: boolean, paginas: number, genero?: string) {
        super(id, titulo, autor, disponible);
        this.paginas = paginas;
        this.genero = genero;
    }
    mostrarInfo(): void {
        console.log(`ID: ${this.id}`);
        console.log(`Titulo: ${this.titulo}`);
        console.log(`Autor: ${this.autor}`);
        console.log(`Disponible: ${this.IsDisponible}`);
        console.log(`Paginas: ${this.paginas}`);
        console.log(`Genero: ${this.Genero}`);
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

    get Genero(): string {
        if (this.genero) {
            return this.genero;
        }
        else {
            return "no Tiene Genero";
        }
    }
}