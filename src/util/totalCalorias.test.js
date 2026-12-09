import { describe, expect, test } from 'vitest'
import totalCalorias from './totalCalorias.js'

describe('totalCalorias', () => {
    test('suma correctamente las calorías de una lista de ejercicios', () => {
        const ejercicios = [
            { nombre: 'Sentadillas', calorias: 50 },
            { nombre: 'Flexiones', calorias: 40 },
            { nombre: 'Abdominales', calorias: 30 },
        ]

        expect(totalCalorias(ejercicios)).toBe(120)
    })

    test('retorna 0 si la lista está vacía o no es un arreglo válido', () => {
        expect(totalCalorias([])).toBe(0)
        expect(totalCalorias()).toBe(0)
        expect(totalCalorias(null)).toBe(0)
    })
})
