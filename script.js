
const units = {
    length: {
        Meter: 1,
        Kilometer: 1000,
        Centimeter: 0.01,
        Millimeter: 0.001,
        Mile: 1609.344,
        Foot: 0.3048
    },

    weight: {
        Kilogram: 1,
        Gram: 0.001,
        Milligram: 0.000001,
        Pound: 0.453592,
        Tonne: 1000
    },

    time: {
        Second: 1,
        Minute: 60,
        Hour: 3600,
        Day: 86400
    }
};

const category = document.getElementById("category");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");

function updateUnits() {

    const selected = category.value;

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    let options;

    if (selected === "temperature") {
        options = ["Celsius", "Fahrenheit", "Kelvin"];
    } else {
        options = Object.keys(units[selected]);
    }

    options.forEach(unit => {
        fromUnit.add(new Option(unit, unit));
        toUnit.add(new Option(unit, unit));
    });
}

function convertUnit() {

    const value = parseFloat(
        document.getElementById("inputValue").value
    );

    const type = category.value;
    const from = fromUnit.value;
    const to = toUnit.value;

    if (document.getElementById("inputValue").value.trim() === "" ||
        !Number.isFinite(value)) {

        document.getElementById("result").textContent =
            "Please enter a valid number.";

        return;
    }

    let answer;

    if (type === "temperature") {

        let celsius;

        if (from === "Celsius") {
            celsius = value;
        } else if (from === "Fahrenheit") {
            celsius = (value - 32) * 5 / 9;
        } else {
            celsius = value - 273.15;
        }

        if (to === "Celsius") {
            answer = celsius;
        } else if (to === "Fahrenheit") {
            answer = (celsius * 9 / 5) + 32;
        } else {
            answer = celsius + 273.15;
        }

    } else {

        const baseValue = value * units[type][from];

        answer = baseValue / units[type][to];

    }

    document.getElementById("result").textContent =
        `${answer.toFixed(4)} ${to}`;
}

category.addEventListener("change", updateUnits);

updateUnits();
