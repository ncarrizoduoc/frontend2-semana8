import { gql } from "@apollo/client";

export const OBTENER_ENTRENAMIENTO = gql`
  query ObtenerEntrenamiento($id: ID!, $simularError: Boolean = false) {
    entrenamiento(id: $id, simularError: $simularError) {
      id
      titulo
      duracion
      categoria
      img
      descripcion
      ejercicios {
        nombre
        repeticiones
        img
        calorias
      }
    }
  }
`;