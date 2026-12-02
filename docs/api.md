# Documentación de la API - Inscripción a Talleres (MERN)

Esta documentación describe todos los endpoints disponibles en el backend de la aplicación de Inscripción a Talleres (Opción A).

---

## Estándar de Respuestas

### Respuesta Exitosa (`200 OK` / `201 Created`)
```json
{
  "success": true,
  "data": { ... },
  "message": "Descripción opcional"
}
```

### Respuesta de Error (`400 Bad Request` / `404 Not Found` / `500 Internal Server Error`)
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Descripción detallada del error"
  }
}
```

---

## Endpoints

### 1. Obtener todos los talleres
- **Ruta**: `GET /api/talleres`
- **Descripción**: Retorna el listado completo de talleres disponibles.
- **Parámetros**: Ninguno.
- **Request Body**: Ninguno.
- **Respuestas**:
  - **`200 OK`**: Retorna el array de talleres.
    ```json
    {
      "success": true,
      "data": [
        {
          "_id": "60c72b2f9b1d8b2d88f12345",
          "titulo": "Taller de React",
          "descripcion": "Aprende React desde cero",
          "capacidadMaxima": 25,
          "fecha": "2026-06-15T10:00:00.000Z",
          "inscriptos": []
        }
      ]
    }
    ```

---

### 2. Obtener un taller por ID
- **Ruta**: `GET /api/talleres/:id`
- **Descripción**: Retorna los detalles de un taller específico.
- **Parámetros URL**:
  - `id` (string, requerido): ID único de Mongoose del taller.
- **Request Body**: Ninguno.
- **Respuestas**:
  - **`200 OK`**: Retorna el objeto del taller.
  - **`404 Not Found`**: Si el taller no existe.
    ```json
    {
      "success": false,
      "error": {
        "code": "TALLER_NOT_FOUND",
        "message": "Taller no encontrado"
      }
    }
    ```

---

### 3. Inscribir usuario a un taller
- **Ruta**: `POST /api/talleres/:id/inscribir`
- **Descripción**: Inscribe un asistente a un taller validando cupos y duplicidad de email.
- **Parámetros URL**:
  - `id` (string, requerido): ID único de Mongoose del taller.
- **Request Body**:
  ```json
  {
    "nombre": "Juan Pérez",
    "email": "juan.perez@example.com"
  }
  ```
- **Respuestas**:
  - **`201 Created`**: Inscripción exitosa, retorna el taller actualizado.
    ```json
    {
      "success": true,
      "data": {
        "_id": "60c72b2f9b1d8b2d88f12345",
        "titulo": "Taller de React",
        "descripcion": "Aprende React desde cero",
        "capacidadMaxima": 25,
        "fecha": "2026-06-15T10:00:00.000Z",
        "inscriptos": [
          {
            "nombre": "Juan Pérez",
            "email": "juan.perez@example.com",
            "fechaInscripcion": "2026-02-12T16:00:00.000Z",
            "_id": "60c72b2f9b1d8b2d88f54321"
          }
        ]
      },
      "message": "Inscripción realizada con éxito"
    }
    ```
  - **`400 Bad Request`**: Datos incompletos, taller lleno (`WORKSHOP_FULL`), o email ya inscripto (`ALREADY_REGISTERED`).
    ```json
    {
      "success": false,
      "error": {
        "code": "ALREADY_REGISTERED",
        "message": "El usuario ya se encuentra inscripto en este taller"
      }
    }
    ```
  - **`404 Not Found`**: Si el taller no existe (`TALLER_NOT_FOUND`).
