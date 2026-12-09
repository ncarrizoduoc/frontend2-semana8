import { describe, expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import EntrenamientoCard from './EntrenamientoCard.jsx'

describe('EntrenamientoCard', () => {
    test('se renderiza con los datos del entrenamiento', () => {
        const entrenamiento = {
            id: 1,
            titulo: 'Full-body para principiantes',
            duracion: 15,
            categoria: 'fuerza',
            img: 'https://example.com/fullbody.jpg',
        }

        render(
            <MemoryRouter>
                <EntrenamientoCard entrenamiento={entrenamiento} />
            </MemoryRouter>
        )

        expect(screen.getByText(entrenamiento.titulo)).toBeInTheDocument()
        expect(screen.getByText(entrenamiento.categoria)).toBeInTheDocument()
        expect(
            screen.getByText(`Duración total: ${entrenamiento.duracion} minutos`)
        ).toBeInTheDocument()

        const image = screen.getByRole('img', {
            name: `Imagen de ${entrenamiento.titulo}`,
        })
        expect(image).toHaveAttribute('src', entrenamiento.img)

        expect(screen.getByRole('link', { name: 'Más información' })).toHaveAttribute(
            'href',
            `/entrenamientos/${entrenamiento.id}`
        )
    })
})
