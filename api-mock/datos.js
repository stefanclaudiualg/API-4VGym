const datosTiposActividad = require('./datos-mock/tipos-actividad.json');
const datosMonitores = require('./datos-mock/monitores.json');
const datosActividades = require('./datos-mock/actividades.json');

const tiposActividad = [...datosTiposActividad];
const monitores = [...datosMonitores];
const actividades = [...datosActividades];

const hoy = new Date();
const anio = hoy.getFullYear();
const mes = String(hoy.getMonth() + 1).padStart(2, '0');
const dia = String(hoy.getDate()).padStart(2, '0');
const fechaHoy = `${anio}-${mes}-${dia}`;

if (fechaHoy !== '2023-12-07') {
  actividades.push(
    {
      id: 3,
      activity_type_id: 1,
      monitors_id: [1],
      date_start: `${fechaHoy}T10:00:00`,
      date_end: `${fechaHoy}T11:30:00`,
    },
    {
      id: 4,
      activity_type_id: 2,
      monitors_id: [1, 4],
      date_start: `${fechaHoy}T17:30:00`,
      date_end: `${fechaHoy}T19:00:00`,
    }
  );
}

let siguienteIdMonitor = monitores.length + 1;
let siguienteIdActividad = actividades.length + 1;

function obtenerSiguienteIdMonitor() {
  return siguienteIdMonitor++;
}

function obtenerSiguienteIdActividad() {
  return siguienteIdActividad++;
}

function construirRespuestaActividad(actividad) {
  const tipoActividad = tiposActividad.find((t) => t.id === actividad.activity_type_id);
  const monitoresActividad = actividad.monitors_id
    .map((id) => monitores.find((m) => m.id === id))
    .filter((m) => m !== undefined);

  return {
    id: actividad.id,
    activity_type: tipoActividad,
    monitors: monitoresActividad,
    date_start: actividad.date_start,
    date_end: actividad.date_end,
  };
}

module.exports = {
  tiposActividad,
  monitores,
  actividades,
  obtenerSiguienteIdMonitor,
  obtenerSiguienteIdActividad,
  construirRespuestaActividad,
};
