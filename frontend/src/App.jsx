import React from 'react';
import TallerList from './components/TallerList';

function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#0f172a', color: '#f8fafc', minHeight: '100vh', padding: '20px' }}>
      <header style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1>Sistema de Inscripción a Talleres</h1>
      </header>
      <main>
        <TallerList />
      </main>
    </div>
  );
}

export default App;
