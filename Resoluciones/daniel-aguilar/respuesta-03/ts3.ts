export {};

// listas de una competencia de atletismo escolar
const alumnos: string[] = ["Miguel", "Elena", "Jorge", "Diana", "Lucas"];
const numeros: number[] = [45, 12, 88, 34, 19];
const vueltas: [number, number] = [3, 5]; 

// operacion matematica con las posiciones de la tupla
const sumaVueltas: number = vueltas[0] + vueltas[1];

// un bucle para armar las cadenas de texto
const filaGente: string[] = alumnos.map((nom, i) => `Num-${numeros[i]} : ${nom}`);

console.log("Corredores:", filaGente.join(" / "));
console.log(`Etapa A: ${vueltas[0]} | Etapa B: ${vueltas[1]}`);
console.log(`Total vueltas hechas: ${sumaVueltas}`);