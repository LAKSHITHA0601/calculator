# Ex.No:06 JavaScript Calculator
## Date: 20/12/2026
## AIM

To design and develop a simple calculator using HTML, CSS, and JavaScript to perform basic arithmetic operations such as addition, subtraction, multiplication, and division.

## ALGORITHM

1. Create an HTML page to design the calculator interface.
2. Create a display field to show the numbers and calculation results.
3. Create buttons for digits from 0 to 9 and arithmetic operators.
4. Use CSS to arrange and style the calculator buttons and display.
5. Write JavaScript functions to handle button clicks.
6. Store the entered numbers and operators in the calculator display.
7. Use JavaScript to evaluate the arithmetic expression.
8. Display the calculated result on the calculator screen.
9. Provide a clear button to reset the calculator.
10. Test the calculator with different arithmetic operations.

## PROGRAM


```javascript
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

    if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
        resultDisplay.textContent = "Invalid input";
        return;
    }

    try {
        const answer = Function(
            '"use strict"; return (' + expression + ')'
        )();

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
```

## OUTPUT
<img width="1916" height="962" alt="Screenshot 2026-12-20 222646" src="https://github.com/user-attachments/assets/cf438f51-21f1-4bc3-aec7-dcff3302a3d1" />



## RESULT

Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.
