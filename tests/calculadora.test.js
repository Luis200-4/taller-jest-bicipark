const { calcularTotal, TASA_EQUIPO } = require('../src/calculadora');

describe('BiciPark', () => {
  
  test('Normal 1: 3 horas sin descuento', () => {
    expect(calcularTotal(3, false)).toBe(6000);
  });
  test('Normal 2: 5 horas con descuento del 5%', () => {
    
    expect(calcularTotal(5, true)).toBe(9500);
  });
  test('Normal 3: 1.5 horas redondea a 2', () => {
    expect(calcularTotal(1.5, false)).toBe(4000);
  });

  // 3 BORDES
  test('Borde 1: 0 horas', () => {
    expect(calcularTotal(0, false)).toBe(0);
  });
  test('Borde 2: horas negativas lanza error', () => {
    expect(() => calcularTotal(-1, false)).toThrow('Horas negativas');
  });
  test('Borde 3: tipo inválido lanza error', () => {
    expect(() => calcularTotal("dos", false)).toThrow('Horas inválidas');
  });
  
  
  test('Borde 4: 10 horas con descuento exacto', () => {
    expect(calcularTotal(10, true)).toBe(19000); 
  });
});