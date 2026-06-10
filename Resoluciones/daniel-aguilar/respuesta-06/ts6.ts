export {};


type puntos_equipo = {
    equipo: string;
    victorias: number;
    empates: number;
    bonus_ofensivo: number;
}

function puntos_victoria(victorias: number): number {
    return victorias * 5;
}

function puntos_empate(empates: number): number {
    return empates * 1;
}

function puntos_bonus_ofensivo(bonus_ofensivo: number): number {
    return bonus_ofensivo * 2;
}

function calculo_puntos_total(equipo: puntos_equipo): number {
    return puntos_victoria(equipo.victorias) + puntos_empate(equipo.empates) + puntos_bonus_ofensivo(equipo.bonus_ofensivo);
}

const equipos: puntos_equipo[] = [
    { equipo: "Equipo A", victorias: 3, empates: 2, bonus_ofensivo: 1 },
    { equipo: "Equipo B", victorias: 4, empates: 1, bonus_ofensivo: 2 },
    { equipo: "Equipo C", victorias: 2, empates: 3, bonus_ofensivo: 0 },
]

// Calcular puntos para cada equipo
equipos.forEach(equipo => {
    const puntos_totales = calculo_puntos_total(equipo);
    console.log(`Puntos totales para ${equipo.equipo}: ${puntos_totales}`);
});


