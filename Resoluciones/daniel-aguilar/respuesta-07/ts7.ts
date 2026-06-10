export {};

type biblioteca = {
    readonly pelicula: string[];
    readonly director: string;
    calificacion: number [];
    obtenerpromedio: () => number;
};

const pelicula: biblioteca = {
    pelicula: ["inception", "interstellar", "prestige", "dunkirk", "tenet"],
    director: "christopher nolan",
    calificacion: [4.5, 4.0, 5.0, 4.8, 4.9],
    obtenerpromedio: function (): number {
        const total = this.calificacion.reduce((acc, curr) => acc + curr, 0);
        return total / this.calificacion.length;
    }
};

const promedio: number = pelicula.obtenerpromedio();
console.log(`Película: ${pelicula.pelicula.join(", ")}\nDirector: ${pelicula.director}\nCalificación Promedio: ${promedio.toFixed(2)}/5`);