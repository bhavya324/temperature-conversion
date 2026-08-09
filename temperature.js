const UNIT_SYMBOLS = {
  celsius: '°C',
  fahrenheit: '°F',
  kelvin: 'K',
}

function toCelsius(value, unit) {
  if (unit === 'celsius') return value
  if (unit === 'fahrenheit') return (value - 32) * (5 / 9)
  if (unit === 'kelvin') return value - 273.15
  throw new Error('Choose a valid starting unit.')
}

function fromCelsius(value, unit) {
  if (unit === 'celsius') return value
  if (unit === 'fahrenheit') return value * (9 / 5) + 32
  if (unit === 'kelvin') return value + 273.15
  throw new Error('Choose a valid target unit.')
}

export function convertTemperature(value, fromUnit, toUnit) {
  if (!Number.isFinite(value)) throw new Error('Enter a valid temperature.')
  if (!(fromUnit in UNIT_SYMBOLS) || !(toUnit in UNIT_SYMBOLS)) throw new Error('Choose valid temperature units.')
  if (fromUnit === 'kelvin' && value < 0) throw new Error('Kelvin cannot be below absolute zero.')

  const result = fromCelsius(toCelsius(value, fromUnit), toUnit)
  if (toUnit === 'kelvin' && result < 0) throw new Error('That value is below absolute zero.')
  return result
}

export function formatResult(value, unit) {
  const rounded = Number(value.toFixed(2))
  return `${rounded.toLocaleString('en-US', { maximumFractionDigits: 2 })} ${UNIT_SYMBOLS[unit]}`
}

export function getFormula(value, fromUnit, toUnit) {
  if (fromUnit === toUnit) return 'No conversion needed'
  const displayValue = Number(value.toFixed(2))
  const formulas = {
    'celsius-fahrenheit': `(${displayValue} × 9/5) + 32`,
    'fahrenheit-celsius': `(${displayValue} − 32) × 5/9`,
    'celsius-kelvin': `${displayValue} + 273.15`,
    'kelvin-celsius': `${displayValue} − 273.15`,
    'fahrenheit-kelvin': `((${displayValue} − 32) × 5/9) + 273.15`,
    'kelvin-fahrenheit': `((${displayValue} − 273.15) × 9/5) + 32`,
  }
  return formulas[`${fromUnit}-${toUnit}`]
}
