const express = require('express');
const enrutador = express.Router();
const datos = require('../datos');

enrutador.get('/', (req, res) => {
  const parametroFecha = req.query.date;
  let resultado = datos.actividades;

  if (parametroFecha) {
    const partes = parametroFecha.split('-');
    if (partes.length === 3) {
      const fechaIso = `${partes[2]}-${partes[1]}-${partes[0]}`;
      resultado = resultado.filter((a) => a.date_start.startsWith(fechaIso));
    }
  }

  res.json(resultado.map((a) => datos.construirRespuestaActividad(a)));
});

enrutador.post('/', (req, res) => {
  const { activity_type_id, monitors_id, date_start, date_end } = req.body;

  const tipoActividad = datos.tiposActividad.find((t) => t.id === Number(activity_type_id));
  if (!tipoActividad) {
    return res.status(400).json({ code: 22, description: 'Tipo de actividad no válido' });
  }

  if (!Array.isArray(monitors_id) || monitors_id.length !== tipoActividad['number-monitors']) {
    return res.status(400).json({
      code: 23,
      description: `Se necesitan ${tipoActividad['number-monitors']} monitores`,
    });
  }

  const idsMonitores = monitors_id.map((id) => Number(id));
  const idsUnicos = new Set(idsMonitores);
  if (idsUnicos.size !== idsMonitores.length) {
    return res.status(400).json({ code: 24, description: 'No se pueden repetir monitores' });
  }

  if (!date_start || !date_end) {
    return res.status(400).json({ code: 25, description: 'Las fechas son obligatorias' });
  }

  const nuevaActividad = {
    id: datos.obtenerSiguienteIdActividad(),
    activity_type_id: Number(activity_type_id),
    monitors_id: idsMonitores,
    date_start: date_start,
    date_end: date_end,
  };

  datos.actividades.push(nuevaActividad);
  res.status(200).json(datos.construirRespuestaActividad(nuevaActividad));
});

enrutador.put('/:activityId', (req, res) => {
  const id = Number(req.params.activityId);
  const actividad = datos.actividades.find((a) => a.id === id);

  if (!actividad) {
    return res.status(404).json({ code: 404, description: 'Actividad no encontrada' });
  }

  const { activity_type_id, monitors_id, date_start, date_end } = req.body;

  const tipoActividad = datos.tiposActividad.find((t) => t.id === Number(activity_type_id));
  if (!tipoActividad) {
    return res.status(400).json({ code: 22, description: 'Tipo de actividad no válido' });
  }

  if (!Array.isArray(monitors_id) || monitors_id.length !== tipoActividad['number-monitors']) {
    return res.status(400).json({
      code: 23,
      description: `Se necesitan ${tipoActividad['number-monitors']} monitores`,
    });
  }

  const idsMonitores = monitors_id.map((idMonitor) => Number(idMonitor));
  const idsUnicos = new Set(idsMonitores);
  if (idsUnicos.size !== idsMonitores.length) {
    return res.status(400).json({ code: 24, description: 'No se pueden repetir monitores' });
  }

  actividad.activity_type_id = Number(activity_type_id);
  actividad.monitors_id = idsMonitores;
  if (date_start) actividad.date_start = date_start;
  if (date_end) actividad.date_end = date_end;

  res.status(200).json(datos.construirRespuestaActividad(actividad));
});

enrutador.delete('/:activityId', (req, res) => {
  const id = Number(req.params.activityId);
  const indice = datos.actividades.findIndex((a) => a.id === id);

  if (indice === -1) {
    return res.status(404).json({ code: 404, description: 'Actividad no encontrada' });
  }

  datos.actividades.splice(indice, 1);
  res.status(200).json({ message: 'Actividad eliminada' });
});

module.exports = enrutador;
