const API_URL = process.env.REACT_APP_API_URL || '/api';

const parseJsonResponse = async (response, defaultErrorMessage) => {
  const contentType = response.headers.get('content-type') || '';
  let data = null;

  if (contentType.includes('application/json')) {
    data = await response.json();
  }

  if (!response.ok) {
    const error = new Error(
      data?.error?.message || `${defaultErrorMessage} (HTTP ${response.status})`
    );
    error.code = data?.error?.code;
    throw error;
  }

  if (!data) {
    throw new Error('Respuesta inesperada del servidor');
  }

  return data;
};

export const obtenerTalleres = async () => {
  const response = await fetch(`${API_URL}/talleres`);
  const data = await parseJsonResponse(response, 'Error al obtener los talleres');
  return data.data;
};

export const inscribirTaller = async (tallerId, datosInscripto) => {
  const response = await fetch(`${API_URL}/talleres/${tallerId}/inscribir`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(datosInscripto),
  });
  return parseJsonResponse(response, 'Error al realizar la inscripción');
};
