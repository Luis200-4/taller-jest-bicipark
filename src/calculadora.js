// src/calculadora.js
const TARIFA = 2000;
const TASA_EQUIPO = 0.05; // N=15 -> (15%5)+5 = 5%

function validarEntradas(horas, esEstudiante) {
  if (typeof horas !== 'number' || isNaN(horas)) throw new Error('Horas inválidas');
  if (horas < 0) throw new Error('Horas negativas');
  if (typeof esEstudiante !== 'boolean') throw new Error('Estudiante inválido');
  return true;
}

function calcularTotal(horas, esEstudiante) {
  validarEntradas(horas, esEstudiante);
  const horasCobradas = Math.ceil(horas);
  let total = horasCobradas * TARIFA;
  if (esEstudiante) total = total - (total * TASA_EQUIPO);
  return total;
}

module.exports = { calcularTotal, validarEntradas, TASA_EQUIPO };