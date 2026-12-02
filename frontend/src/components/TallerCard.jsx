import React, { useState } from 'react';

const TallerCard = ({ taller, onInscribir }) => {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [mensaje, setMensaje] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const inscriptosCount = taller.inscriptos?.length || 0;
  const isFull = inscriptosCount >= taller.capacidadMaxima;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setMensaje(null);
    setLoading(true);

    try {
      await onInscribir(taller._id, { nombre, email });
      setMensaje('¡Inscripción exitosa!');
      setNombre('');
      setEmail('');
      setShowForm(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      border: '1px solid #7dd3fc', 
      borderRadius: '8px', 
      padding: '20px', 
      margin: '16px 0', 
      backgroundColor: '#e0f2fe', 
      color: '#0f172a',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' 
    }}>
      <h3 style={{ marginTop: '0', color: '#0369a1' }}>{taller.titulo}</h3>
      <p>{taller.descripcion}</p>
      <p><strong>Fecha:</strong> {new Date(taller.fecha).toLocaleDateString()}</p>
      <p><strong>Cupos:</strong> {inscriptosCount} / {taller.capacidadMaxima}</p>

      {mensaje && <p style={{ color: '#15803d', fontWeight: 'bold' }}>{mensaje}</p>}
      {error && <p style={{ color: '#b91c1c', fontWeight: 'bold' }}>{error}</p>}

      {!isFull ? (
        <div>
          {!showForm ? (
            <button 
              onClick={() => setShowForm(true)} 
              style={{ 
                padding: '10px 20px', 
                cursor: 'pointer', 
                backgroundColor: '#ef4444', 
                color: '#ffffff', 
                border: 'none', 
                borderRadius: '6px', 
                fontWeight: 'bold',
                fontSize: '14px',
                transition: 'background-color 0.2s'
              }}
            >
              Inscribirme
            </button>
          ) : (
            <form onSubmit={handleSubmit} style={{ marginTop: '12px' }}>
              <div style={{ marginBottom: '8px' }}>
                <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>Nombre: </label>
                <input
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  required
                  style={{ padding: '6px', width: '100%', boxSizing: 'border-box', border: '1px solid #cbd5e1', borderRadius: '4px' }}
                />
              </div>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>Email: </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{ padding: '6px', width: '100%', boxSizing: 'border-box', border: '1px solid #cbd5e1', borderRadius: '4px' }}
                />
              </div>
              <button 
                type="submit" 
                disabled={loading} 
                style={{ 
                  padding: '8px 16px', 
                  marginRight: '8px', 
                  cursor: 'pointer', 
                  backgroundColor: '#ef4444', 
                  color: '#ffffff', 
                  border: 'none', 
                  borderRadius: '4px', 
                  fontWeight: 'bold' 
                }}
              >
                {loading ? 'Inscribiendo...' : 'Confirmar'}
              </button>
              <button 
                type="button" 
                onClick={() => setShowForm(false)} 
                style={{ 
                  padding: '8px 16px', 
                  cursor: 'pointer', 
                  backgroundColor: '#64748b', 
                  color: '#ffffff', 
                  border: 'none', 
                  borderRadius: '4px', 
                  fontWeight: 'bold' 
                }}
              >
                Cancelar
              </button>
            </form>
          )}
        </div>
      ) : (
        <p style={{ color: '#b91c1c', fontWeight: 'bold' }}>Taller Completo</p>
      )}
    </div>
  );
};

export default TallerCard;
