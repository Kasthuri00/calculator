const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let currentInput = '';
let operator = '';
let previousInput = '';

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.innerText;

        if (!isNaN(value)) {
            currentInput += value;
            display.value = currentInput;
        }
        else if (value === 'C') {
            currentInput = '';
            previousInput = '';
            operator = '';
            display.value = '';
        }
        else if (value === '=') {
            if (currentInput && previousInput && operator) {
                display.value = calculate(previousInput, currentInput, operator);
                currentInput = display.value;
                previousInput = '';
                operator = '';
            }
        }
        else {
            operator = value;
            previousInput = currentInput;
            currentInput = '';
        }
    });
});

// Calculation Logic
function calculate(a, b, op) {
    a = parseFloat(a);
    b = parseFloat(b);

    switch (op) {
        case '+': return a + b;
        case '−': return a - b;
        case '×': return a * b;
        case '÷': return b !== 0 ? a / b : 'Error';
        default: return b;
    }
}

// BONUS: Keyboard Support
document.addEventListener('keydown', (e) => {
    if (!isNaN(e.key)) {
        currentInput += e.key;
        display.value = currentInput;
    }
    if (['+', '-', '*', '/'].includes(e.key)) {
        operator = e.key === '*' ? '×' : e.key === '/' ? '÷' : e.key;
        previousInput = currentInput;
        currentInput = '';
    }
    if (e.key === 'Enter') {
        if (currentInput && previousInput && operator) {
            display.value = calculate(previousInput, currentInput, operator);
            currentInput = display.value;
            previousInput = '';
            operator = '';
        }
    }
    if (e.key === 'Escape') {
        currentInput = '';
        previousInput = '';
        operator = '';
        display.value = '';
    }
});
