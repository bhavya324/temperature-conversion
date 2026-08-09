import { convertTemperature, formatResult, getFormula } from './temperature.js'

const form = document.querySelector('#converter-form')
const input = document.querySelector('#temperature')
const fromUnit = document.querySelector('#from-unit')
const toUnit = document.querySelector('#to-unit')
const result = document.querySelector('#result')
const resultValue = document.querySelector('#result-value')
const formula = document.querySelector('#formula')
const errorMessage = document.querySelector('#error-message')
const swapButton = document.querySelector('#swap-units')

function renderConversion() {
  const value = Number(input.value)

  if (input.value.trim() === '' || !Number.isFinite(value)) {
    errorMessage.textContent = 'Enter a valid temperature to continue.'
    errorMessage.hidden = false
    result.hidden = true
    return
  }

  try {
    const converted = convertTemperature(value, fromUnit.value, toUnit.value)
    resultValue.textContent = formatResult(converted, toUnit.value)
    formula.textContent = getFormula(value, fromUnit.value, toUnit.value)
    errorMessage.hidden = true
    result.hidden = false
    result.classList.remove('result-card--updated')
    requestAnimationFrame(() => result.classList.add('result-card--updated'))
  } catch (error) {
    errorMessage.textContent = error.message
    errorMessage.hidden = false
    result.hidden = true
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault()
  renderConversion()
})

swapButton.addEventListener('click', () => {
  const previousFrom = fromUnit.value
  fromUnit.value = toUnit.value
  toUnit.value = previousFrom
  renderConversion()
})

renderConversion()
