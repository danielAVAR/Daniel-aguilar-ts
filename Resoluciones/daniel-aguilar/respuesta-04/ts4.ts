export {};

// molde para un bicho del juego
interface Monstruo {
  apodo: string;
  elemento: string;
  fuerza: number;
  hp: number;
  poder: string;
  zona?: string; // este puede faltar
}

const grupoBichos: Monstruo[] = [
  { apodo: "Flama", elemento: "Fuego", fuerza: 4, hp: 50, poder: "Lanzallamas" },
  { apodo: "Gota", elemento: "Agua", fuerza: 12, hp: 110, poder: "Chorro Presion", zona: "Rio Azul" },
  { apodo: "Roca", elemento: "Tierra", fuerza: 15, hp: 140, poder: "Derrumbe", zona: "Mina Antigua" },
];

// sacar solo los que tengan mas de 10 de fuerza
const losFuertes: Monstruo[] = grupoBichos.filter((bicho) => bicho.fuerza >= 10);

console.table(grupoBichos);
console.log("Bichos peligrosos:", losFuertes.map((bicho) => bicho.apodo).join(", "));