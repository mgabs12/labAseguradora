import React, { useState } from 'react';

function App() {
  const [idCrear, setIdCrear] = useState('');
  const [titular, setTitular] = useState('');
  const [crearResp, setCrearResp] = useState(null);

  const [idAsist, setIdAsist] = useState('');
  const [asistResp, setAsistResp] = useState(null);

  async function crearPoliza(e) {
    e.preventDefault();
    setCrearResp(null);
    try {
      const res = await fetch('http://localhost:5000/poliza', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: idCrear, titular })
      });
      const data = await res.json();
      setCrearResp({ status: res.status, data });
    } catch (err) {
      setCrearResp({ error: err.message });
    }
  }

  async function pedirAsistencia(e) {
    e.preventDefault();
    setAsistResp(null);
    try {
      const res = await fetch(`http://localhost:5001/asistencia/${idAsist}`);
      const data = await res.json();
      setAsistResp({ status: res.status, data });
    } catch (err) {
      setAsistResp({ error: err.message });
    }
  }

  return (
    <div style={{ maxWidth: 900, margin: '2rem auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>Demo — Microservicios Pólizas / Asistencia</h1>

      <section style={{ marginBottom: '2rem' }}>
        <h2>Crear póliza</h2>
        <form onSubmit={crearPoliza}>
          <input placeholder="id" value={idCrear} onChange={e => setIdCrear(e.target.value)} required />
          <input placeholder="titular" value={titular} onChange={e => setTitular(e.target.value)} required />
          <button type="submit">Crear póliza</button>
        </form>
        {crearResp && <pre>{JSON.stringify(crearResp, null, 2)}</pre>}
      </section>

      <section>
        <h2>Solicitar asistencia</h2>
        <form onSubmit={pedirAsistencia}>
          <input placeholder="id de póliza" value={idAsist} onChange={e => setIdAsist(e.target.value)} required />
          <button type="submit">Pedir asistencia</button>
        </form>
        {asistResp && <pre>{JSON.stringify(asistResp, null, 2)}</pre>}
      </section>
    </div>
  );
}

export default App;