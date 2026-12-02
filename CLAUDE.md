# CLAUDE.md - Guías de Desarrollo para Inscripción a Talleres (MERN)

Este documento establece las reglas de trabajo, convenciones y arquitectura obligatorias para el desarrollo de la aplicación full-stack de **Inscripción a talleres** (Opción A) utilizando el stack MERN (MongoDB con Mongoose, Express, React y Node.js).

---

## 1. Estructura del Repositorio
El repositorio debe mantener estrictamente la siguiente organización de carpetas en la raíz:
- `backend/`: Código del servidor (Node.js/Express/MongoDB).
- `frontend/`: Código de la interfaz de usuario (React).
- `docs/`: Documentación del proyecto, diagramas y especificaciones.

---

## 2. Arquitectura del Backend
El backend debe seguir una **separación estricta en capas**:
- **Routes (`/routes`)**: Definición de endpoints y asociación con middlewares y controladores.
- **Controllers (`/controllers`)**: Manejo de peticiones HTTP (`req`, `res`), validación de entrada superficial y llamadas a los servicios.
- **Services (`/services`)**: Lógica de negocio pura, operaciones con modelos de Mongoose y reglas de negocio.
- **Models (`/models`)**: Definición de esquemas y modelos de Mongoose.

### Formato de Respuestas y Errores
- **Respuesta Exitosa**:
  ```json
  {
    "success": true,
    "data": { ... },
    "message": "Descripción opcional"
  }
  ```
- **Respuesta de Error**:
  ```json
  {
    "success": false,
    "error": {
      "code": "ERROR_CODE",
      "message": "Descripción detallada del error"
    }
  }
  ```
- **Códigos HTTP Correctos**: Usar rigurosamente los códigos estándar (`200 OK`, `201 Created`, `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `500 Internal Server Error`).

---

## 3. Flujo de Trabajo
- **Planificación previa**: Proponer siempre un plan de acción detallado antes de escribir cualquier línea de código y esperar la aprobación del usuario.
- **Iteración controlada**: Ejecutar los cambios paso a paso según lo acordado en el plan.

---

## 4. Alcance Estricto
- **Cero funcionalidades extra**: No agregar características, componentes, endpoints o dependencias que no hayan sido explícitamente solicitados en los requerimientos del proyecto.

---

## 5. Gestión de Dependencias
- **Prohibido instalar paquetes sin autorización**: No instalar ninguna librería o paquete (npm) sin consultar y obtener aprobación previa.

---

## 6. Testing
- **Enfoque TDD / Integrado**: Implementar tests antes o junto con cada funcionalidad.
- **Inmutabilidad de los tests**: **Nunca** modificar los tests existentes con el único propósito de forzarlos a pasar. Los tests deben reflejar fielmente los requerimientos y corregir el código de producción si fallan.

---

## 7. Seguridad y Configuración
- **Cero secretos en código**: Nunca incluir claves, contraseñas, tokens o cadenas de conexión hardcodeadas en el código fuente.
- **Variables de entorno**: Utilizar archivos `.env` para la configuración local (asegurándose de que estén excluidos en `.git`). Proveer siempre un archivo `.env.example` documentado con las variables requeridas.
