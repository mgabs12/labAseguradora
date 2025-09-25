const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;
const polizas = {}; // base de datos en memoria

app.post('/poliza', (req, res) => {
  const { id, titular } = req.body;
  if (!id || !titular) return res.status(400).json({ error: 'Faltan id o titular' });
  if (polizas[id]) return res.status(409).json({ error: 'Póliza ya existe' });
  polizas[id] = { id, titular };
  return res.status(201).json(polizas[id]);
});

app.get('/polizas/:id', (req, res) => {
  const id = req.params.id;
  const pol = polizas[id];
  if (!pol) return res.status(404).json({ error: 'Póliza no encontrada' });
  return res.json(pol);
});

// opcional: listar todas
app.get('/polizas', (req, res) => res.json(Object.values(polizas)));

app.listen(PORT, () => console.log(`Servicio PÓLIZAS escuchando en puerto ${PORT}`));