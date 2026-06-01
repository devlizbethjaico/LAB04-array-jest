const { obtenerAprobados, calcularPromedio,
        buscarEstudiante, ordenarPorNota } = require('../../src/estudiantes/listaEstudiantes');

// Datos de prueba — acta de notas simulada
const estudiantes = [
  { nombre: 'Maria Quispe',    nota: 15 },
  { nombre: 'Manuel Ore',   nota: 8  },
  { nombre: 'Crisologo Aguilar', nota: 13 },
  { nombre: 'Dianeth Vila', nota: 10 },
  { nombre: 'Carlos Garaundo', nota: 18 },
];

describe('Lista de Estudiantes', () => {

  describe('obtenerAprobados()', () => {
    test('devuelve solo estudiantes con nota >= 11', () => {
      const aprobados = obtenerAprobados(estudiantes);
      expect(aprobados).toHaveLength(3);          // 3 aprobados
    });

    test('Maria Quispe está entre los aprobados', () => {
      const aprobados = obtenerAprobados(estudiantes);
      expect(aprobados).toContainEqual({ nombre: 'Maria Quispe', nota: 15 });
    });

    test('Manuel Ore NO está entre los aprobados', () => {
      const aprobados = obtenerAprobados(estudiantes);
      expect(aprobados).not.toContainEqual({ nombre: 'Manuel Ore', nota: 8 });
    });
  });

  describe('calcularPromedio()', () => {
    test('promedio correcto: (15+8+13+10+18)/5 = 12.8', () => {
      expect(calcularPromedio(estudiantes)).toBe(12.8);
    });

    test('lista vacía devuelve 0', () => {
      expect(calcularPromedio([])).toBe(0);
    });
  });

  describe('buscarEstudiante()', () => {
    test('encuentra a Crisologo Aguilar por nombre', () => {
      const encontrado = buscarEstudiante(estudiantes, 'Crisologo Aguilar');
      expect(encontrado).toEqual({ nombre: 'Crisologo Aguilar', nota: 13 });
    });

    test('devuelve null si el estudiante no existe', () => {
      expect(buscarEstudiante(estudiantes, 'Pedro Perez')).toBeNull();
    });
  });

  describe('ordenarPorNota()', () => {
    test('Carlos Garaundo (18) queda primera', () => {
      const ordenados = ordenarPorNota(estudiantes);
      expect(ordenados[0]).toEqual({ nombre: 'Carlos Garaundo', nota: 18 });
    });
  });
});
