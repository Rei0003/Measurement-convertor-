const conversions = {
  "lbs": ["kg", "tonnes", "g"],
  "kg": ["lbs", "g", "tonnes"],
  "in": ["cm", "meters", "feet"],
  "cm": ["in", "meters", "feet"],
  "feet": ["meters", "in", "cm"],
  "meters": ["feet", "cm", "in"],
  "km/h": ["mp/h"],
  "mp/h": ["km/h"],
  "gallons": ["litres"],
  "litres": ["gallons"]
};

const conversionFactors = {
  "lbs": { "kg": 0.453592, "tonnes": 0.000453592, "g": 453.592 },
  "kg": { "lbs": 2.20462, "g": 1000, "tonnes": 0.001 },
  "g": { "lbs": 0.00220462, "kg": 0.001, "tonnes": 0.000001 },
  "tonnes": { "lbs": 2204.62, "kg": 1000, "g": 1e6 },

  "in": { "cm": 2.54, "meters": 0.0254, "feet": 0.0833333 },
  "cm": { "in": 0.393701, "meters": 0.01, "feet": 0.0328084 },
  "feet": { "meters": 0.3048, "in": 12, "cm": 30.48 },
  "meters": { "feet": 3.28084, "cm": 100, "in": 39.3701 },

  "km/h": { "mp/h": 0.621371 },
  "mp/h": { "km/h": 1.60934 },

  "gallons": { "litres": 3.78541 },
  "litres": { "gallons": 0.264172 }
};

function updateOutputOptions() {
  const inputSelect = document.querySelector(".inputContainer select");
  const outputSelect = document.querySelector(".outputContainer select");

  const selected = inputSelect.value;

  outputSelect.innerHTML = "";

  if (selected === "select") {
    outputSelect.innerHTML = `<option selected>select</option>`;
    return;
  }

  const opts = conversions[selected];

  if (!opts) {
    outputSelect.innerHTML = `<option selected>No valid options</option>`;
    return;
  }

  opts.forEach(unit => {
    const option = document.createElement("option");
    option.textContent = unit;
    outputSelect.appendChild(option);
  });
}

function Convert() {
  const inputValue = parseFloat(document.querySelector(".inputContainer input").value);
  const inputUnit = document.querySelector(".inputContainer select").value;
  const outputUnit = document.querySelector(".outputContainer select").value;
  const outputInput = document.querySelector(".outputContainer input");

  if (isNaN(inputValue)) {
    alert("Please enter a valid number!");
    return;
  }

  if (inputUnit === "select" || outputUnit === "select") {
    alert("Please select both units!");
    return;
  }

  const factor = conversionFactors[inputUnit][outputUnit];

  if (factor === undefined) {
    alert("Conversion not available!");
    return;
  }

  const result = inputValue * factor;
  outputInput.value = Math.round(result * 100) / 100;
}

document.querySelector(".inputContainer select")
  .addEventListener("change", updateOutputOptions);

