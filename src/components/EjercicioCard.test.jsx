import { describe, expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import EjercicioCard from './EjercicioCard.jsx'

describe('EjercicioCard', () => {
    test('se renderiza con los datos del ejercicio', () => {
        const ejercicio = {
            nombre: 'Sentadillas',
            repeticiones: 15,
            img: 'https://example.com/sentadillas.jpg',
            calorias: 50,
        }

        render(<EjercicioCard ejercicio={ejercicio} />)

        expect(screen.getByText(ejercicio.nombre)).toBeInTheDocument()
        expect(
            screen.getByText(`Repeticiones: ${ejercicio.repeticiones}`)
        ).toBeInTheDocument()
        expect(
            screen.getByText(`Calorías quemadas: ${ejercicio.calorias} kcal`)
        ).toBeInTheDocument()

        const imgEjercicio = screen.getByRole('img', {
            name: `Imagen de ejercicio ${ejercicio.nombre}`,
        })
        expect(imgEjercicio).toHaveAttribute('src', ejercicio.img)
    })
})
