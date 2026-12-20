const expressionDisplay = document.getElementById("expression");
const resultDisplay = document.getElementById("result");
const buttons = document.querySelectorAll(".buttons button");

let expression = "";

function updateScreen() {
    expressionDisplay.textContent = expression || "0";
}

function calculate() {
    if (!expression) {
        resultDisplay.textContent = "0";
        return;
    }

    // Only allow numbers, decimal points and the four arithmetic operators.
    if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
        resultDisplay.textContent = "Invalid input";
        return;
    }

    try {
        const answer = Function('"use strict"; return (' + expression + ')')();

        if (!Number.isFinite(answer)) {
            resultDisplay.textContent = "Cannot divide by zero";
            return;
        }

        resultDisplay.textContent = Number.isInteger(answer)
            ? String(answer)
            : String(Number(answer.toFixed(8)));
    } catch (error) {
        resultDisplay.textContent = "Invalid operation";
    }
}

function addValue(value) {
    expression += value;
    updateScreen();
    calculate();
}

function clearCalculator() {
    expression = "";
    updateScreen();
    resultDisplay.textContent = "0";
}

function deleteLast() {
    expression = expression.slice(0, -1);
    updateScreen();
    if (expression) {
        calculate();
    } else {
        resultDisplay.textContent = "0";
    }
}

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const action = button.dataset.action;
        const value = button.dataset.value;

        if (action === "clear") {
            clearCalculator();
        } else if (action === "delete") {
            deleteLast();
        } else if (action === "equals") {
            calculate();
            expression = resultDisplay.textContent;
            updateScreen();
        } else if (value !== undefined) {
            addValue(value);
        }
    });
});

document.addEventListener("keydown", (event) => {
    if (/^[0-9.+\-*/]$/.test(event.key)) {
        addValue(event.key);
    } else if (event.key === "Enter" || event.key === "=") {
        calculate();
    } else if (event.key === "Backspace") {
        deleteLast();
    } else if (event.key === "Escape") {
        clearCalculator();
    }
});
