export {};

// datos para revisar el motor de una moto de carga
const tipoMoto: string = "Motocarguero";
const linea: string = "King 200";
const fuerzaCc: number = 200;
const km: number = 8500;
const marcha: boolean = false;
const avisoKm: number | null = null;
const textoVacio: undefined = undefined;

// calculo si ya se paso del kilometraje limite
const tocaTaller: boolean = km >= 6000;

console.log("Datos de la moto:");
console.log({ tipoMoto, linea, fuerzaCc, km, marcha, avisoKm, textoVacio });
console.log(tocaTaller ? "Alerta: Cambiar aceite ya." : "La moto puede seguir trabajando.");