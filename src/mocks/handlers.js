import { http, graphql, HttpResponse, delay } from 'msw';
import entrenamientosJson from '../data/entrenamientos.json';
import { GRAPHQL_ENDPOINT } from '../graphql/endpoint';

const apiGraphql = graphql.link(GRAPHQL_ENDPOINT);

export const handlers = [
    // Endpoint para obtener los entrenamientos
    http.get('/api/entrenamientos', async ({ request }) => {
        await delay(1000); // Esperar 1 segundo para simular espera
        const url = new URL(request.url);
        const error = url.searchParams.get('error');

        if (error === "404") {
            return HttpResponse.json({ message: "Not found" }, { status: 404 })

        } else if (error === "500") {
            return HttpResponse.json({ message: "Internal Server Error" }, { status: 500 })
        }

        const entrenamientos = entrenamientosJson;

        return HttpResponse.json(entrenamientos);
    }),

    apiGraphql.query("ObtenerEntrenamiento", async ({ variables }) => {
        await delay(1000);

        if (variables?.simularError) {
            return HttpResponse.json({
                errors: [
                    {
                        message: "No se pudo obtener información del entrenamiento buscado.",
                        extensions: { code: "ERROR_SIMULADO" },
                    },
                ],
            }, { status: 404 });
        }

        const entrenamiento = entrenamientosJson.find(
            (item) => String(item.id) === String(variables?.id)
        );

        return HttpResponse.json({
            data: {
                entrenamiento: entrenamiento ?? null,
            },
        });
    })
]