import React, { useEffect, useState } from 'react';
import { obtenerTalleres, inscribirTaller } from '../services/tallerApi';
import TallerCard from './TallerCard';

const TallerList = () => {
  const [talleres, setTalleres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const cargarTalleres = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await obtenerTalleres();
      setTalleres(data);
    } catch (err) {
      setError(err.message || 'Error al cargar los talleres');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarTalleres();
  }, []);

  const handleInscribir = async (tallerId, datosInscripto) => {
    await inscribirTaller(tallerId, datosInscripto);
    await cargarTalleres(); // Recargar para actualizar cupos
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '40px', color: '#f8fafc' }}><p>Cargando talleres...</p></div>;
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#f8fafc' }}>
        <p style={{ color: '#f87171' }}>Error: {error}</p>
        <button onClick={cargarTalleres} style={{ padding: '8px 16px', cursor: 'pointer', backgroundColor: '#3b82f6', color: '#fff', border: 'none', borderRadius: '4px' }}>Reintentar</button>
      </div>
    );
  }

  if (talleres.length === 0) {
    return <div style={{ textAlign: 'center', padding: '40px', color: '#f8fafc' }}><p>No hay talleres disponibles en este momento.</p></div>;
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h2 style={{ color: '#f8fafc', textAlign: 'center', marginBottom: '20px' }}>Talleres Disponibles</h2>
      {talleres.map((taller) => (
        <TallerCard key={taller._id} taller={taller} onInscribir={handleInscribir} />
      ))}
    </div>
  );
};

export default TallerList;
