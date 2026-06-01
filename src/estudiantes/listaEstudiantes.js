// ==============================================
// EJERCICIO 03: Lista de Estudiantes
// Contexto: Acta de notas del sistema académico UNSCH
// ==============================================

const obtenerAprobados = (estudiantes) =>
  estudiantes.filter(estudiante => estudiante.nota >= 11);

const calcularPromedio = (estudiantes) => {
  if (estudiantes.length === 0) return 0;

  const suma = estudiantes.reduce(
    (acumulador, estudiante) => acumulador + estudiante.nota,
    0
  );

  return parseFloat((suma / estudiantes.length).toFixed(2));
};

const buscarEstudiante = (estudiantes, nombre) =>
  estudiantes.find(
    estudiante =>
      estudiante.nombre.toLowerCase() === nombre.toLowerCase()
  ) || null;

const ordenarPorNota = (estudiantes) =>
  [...estudiantes].sort((a, b) => b.nota - a.nota);

module.exports = {
  obtenerAprobados,
  calcularPromedio,
  buscarEstudiante,
  ordenarPorNota
};