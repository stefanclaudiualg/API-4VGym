const express = require('express');
const enrutador = express.Router();
const datos = require('../datos');

enrutador.get('/', (req, res) => {
  res.json(datos.tiposActividad);
});

module.exports = enrutador;
