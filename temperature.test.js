import assert from 'node:assert/strict'
import test from 'node:test'
import { convertTemperature, formatResult, getFormula } from './temperature.js'

test('converts between Celsius and Fahrenheit', () => {
  assert.equal(convertTemperature(0, 'celsius', 'fahrenheit'), 32)
  assert.equal(convertTemperature(212, 'fahrenheit', 'celsius'), 100)
})

test('converts Kelvin and enforces absolute zero', () => {
  assert.equal(convertTemperature(273.15, 'kelvin', 'celsius'), 0)
  assert.throws(() => convertTemperature(-1, 'kelvin', 'celsius'), /absolute zero/)
})

test('formats compact results and formulas', () => {
  assert.equal(formatResult(98.60001, 'fahrenheit'), '98.6 °F')
  assert.equal(getFormula(0, 'celsius', 'fahrenheit'), '(0 × 9/5) + 32')
})
