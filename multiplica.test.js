const multiplica = require('./multiplica');

test('multiplica dos números correctamente', () => {
  expect(multiplica(2, 3)).toBe(6);
});

test('multiplica por cero da cero', () => {
  expect(multiplica(5, 0)).toBe(0);
});

test('multiplica números negativos', () => {
  expect(multiplica(-4, 2)).toBe(-8);
});
