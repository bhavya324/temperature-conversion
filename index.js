
function convert() {
  const input = document.getElementById("textbox").value;
  const result = document.getElementById("result");

  if (input === "") {
    result.style.display = "block";
    result.textContent = "Please enter a value.";
    return;
  }

  if (document.getElementById("toFahrenheit").checked) {
    const output = (input * 9 / 5 + 32).toFixed(2);
    result.textContent = `${output} °F`;
    result.style.display = "block";
  } 
  else if (document.getElementById("toCelsius").checked) {
    const output = ((input - 32) * 5 / 9).toFixed(2);
    result.textContent = `${output} °C`;
    result.style.display = "block";
  } 
  else {
    result.textContent = "Please select a conversion option.";
    result.style.display = "block";
  }
}
