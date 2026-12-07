const API_URL = process.env.REACT_APP_API_URL || 'https://inscripciones-de-talleres-q3gr.vercel.app/api';

export const obtenerTalleres = async () => {
  const response = await fetch(`${API_URL}/talleres`);
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error?.message || 'Error al obtener los talleres');
  } 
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
  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.error?.message || 'Error al realizar la inscripción');
    error.code = data.error?.code;
    throw error;
  }
  return data;
};
