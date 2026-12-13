const express = require('express');
const enrutador = express.Router();
const datos = require('../datos');

enrutador.get('/', (req, res) => {
  res.json(datos.monitores);
});

enrutador.post('/', (req, res) => {
  const { name, email, phone, photo } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({ code: 21, description: 'El nombre es obligatorio' });
  }

  const nuevoMonitor = {
    id: datos.obtenerSiguienteIdMonitor(),
    name: name.trim(),
    email: email ? email.trim() : '',
    phone: phone ? phone.trim() : '',
    photo: photo || '',
  };

  datos.monitores.push(nuevoMonitor);
  res.status(200).json(nuevoMonitor);
});

enrutador.put('/:monitorId', (req, res) => {
  const id = Number(req.params.monitorId);
  const monitor = datos.monitores.find((m) => m.id === id);

  if (!monitor) {
    return res.status(404).json({ code: 404, description: 'Monitor no encontrado' });
  }

  const { name, email, phone, photo } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({ code: 21, description: 'El nombre es obligatorio' });
  }

  monitor.name = name.trim();
  monitor.email = email ? email.trim() : '';
  monitor.phone = phone ? phone.trim() : '';
  monitor.photo = photo || '';

  res.status(200).json(monitor);
});

enrutador.delete('/:monitorId', (req, res) => {
  const id = Number(req.params.monitorId);
  const indice = datos.monitores.findIndex((m) => m.id === id);

  if (indice === -1) {
    return res.status(404).json({ code: 404, description: 'Monitor no encontrado' });
  }

  const tieneActividades = datos.actividades.some((a) => a.monitors_id.includes(id));

  if (tieneActividades) {
    return res.status(400).json({
      code: 30,
      description: 'No se puede borrar un monitor porque tiene actividades asignadas',
    });
  }

  datos.monitores.splice(indice, 1);
  res.status(200).json({ message: 'Monitor eliminado' });
});

module.exports = enrutador;
