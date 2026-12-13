const express = require('express');
const cors = require('cors');
const aplicacion = express();
const PUERTO = 3000;

aplicacion.use(cors());
aplicacion.use(express.json());

const rutasTiposActividad = require('./rutas/tipos-actividad');
const rutasMonitores = require('./rutas/monitores');
const rutasActividades = require('./rutas/actividades');

aplicacion.use('/activity-types', rutasTiposActividad);
aplicacion.use('/monitors', rutasMonitores);
aplicacion.use('/activities', rutasActividades);

aplicacion.use('/v1/activity-types', rutasTiposActividad);
aplicacion.use('/v1/monitors', rutasMonitores);
aplicacion.use('/v1/activities', rutasActividades);

aplicacion.get('/', (req, res) => {
  res.send('API Mock 4V GYM funcionando en http://localhost:3000');
});

aplicacion.listen(PUERTO, () => {
  console.log(`API Mock 4V GYM levantada en http://localhost:${PUERTO}`);
});
