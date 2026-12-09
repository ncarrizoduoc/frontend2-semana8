export default function totalCalorias(entrenamientos = []) {
    if (!Array.isArray(entrenamientos) || entrenamientos.length === 0) {
        return 0;
    }

    return entrenamientos.reduce((total, entrenamiento) => total + entrenamiento.calorias, 0);
}