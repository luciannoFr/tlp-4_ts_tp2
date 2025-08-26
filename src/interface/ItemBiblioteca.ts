export interface ItemBiblioteca {
    readonly id: number;
    titulo: string;
    autor: string;
    mostrarInfo(): void;
}