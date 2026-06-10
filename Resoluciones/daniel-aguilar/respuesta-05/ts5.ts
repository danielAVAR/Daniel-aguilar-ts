export {};

// opciones que solo pueden ser estas palabras
type LetraTalla = "G" | "X"; 
type TipoElemento = "parche" | "hilo" | "cinta";

type ObjetoCostura = {
  num: string;
  detalle: string;
  clase: TipoElemento;
  medida: LetraTalla;
  precioCosto: number;
  rebaja: number;
};

const articulo: ObjetoCostura = {
  num: "REF-001",
  detalle: "Hilo elastico reforzado",
  clase: "hilo",
  medida: "X",
  precioCosto: 45000,
  rebaja: 10,
};

// cuenta para sacar el precio cobrando menos
const neto: number = articulo.precioCosto * (1 - articulo.rebaja / 100);

console.log(articulo);
console.log(`Cobrar: $${neto.toLocaleString("es-CO")}`);