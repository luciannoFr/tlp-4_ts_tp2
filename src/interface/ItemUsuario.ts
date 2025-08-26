import type { Material } from "../models/ClassMaterial.js";

export interface ItemUsuario {
    id: number;
    nombre: string;
    prestar(material:Material):void;
}