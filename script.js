let display = document.getElementById('display');
let displayValue = '0';
let shouldResetDisplay = false;

function appendNumber(num) {
    if (shouldResetDisplay) {
        displayValue = num;
        shouldResetDisplay = false;
    } else {
        // Prevent leading zeros
        if (displayValue === '0' && num !== '.') {
            displayValue = num;
        } else if (num === '.' && displayValue.includes('.')) {
            return; // Prevent multiple decimal points
        } else {
            displayValue += num;
        }
    }
    updateDisplay();
}

function appendOperator(op) {
    shouldResetDisplay = true;
    // Prevent multiple operators in a row
    if (displayValue === '' || /[+\-×÷−]$/.test(displayValue)) {
        return;
    }
    displayValue += op;
    updateDisplay();
}

function clearDisplay() {
    displayValue = '0';
    shouldResetDisplay = false;
    updateDisplay();
}

function deleteLast() {
    if (displayValue.length > 1) {
        displayValue = displayValue.slice(0, -1);
    } else {
        displayValue = '0';
    }
    updateDisplay();
}

function calculate() {
    if (displayValue === '' || /[+\-×÷−]$/.test(displayValue)) {
        return;
    }

    try {
        // Replace frog-themed operators with standard ones
        let expression = displayValue
            .replace(/−/g, '-')
            .replace(/×/g, '*')
            .replace(/÷/g, '/')
            .replace(/,/g, '.');
        
        // Use Function instead of eval for slightly better security
        let result = Function('"use strict"; return (' + expression + ')')();
        
        // Round to avoid floating point errors
        result = Math.round(result * 100000000) / 100000000;
        
        displayValue = result.toString();
        shouldResetDisplay = true;
        updateDisplay();
    } catch (error) {
        display.value = 'Error';
        displayValue = '0';
        shouldResetDisplay = true;
        setTimeout(() => {
            updateDisplay();
        }, 1500);
    }
}

function updateDisplay() {
    display.value = displayValue;
}

// Allow keyboard input
document.addEventListener('keydown', (event) => {
    if (event.key >= '0' && event.key <= '9') {
        appendNumber(event.key);
    } else if (event.key === '+' || event.key === '-' || event.key === '*' || event.key === '/') {
        appendOperator(event.key);
    } else if (event.key === '.' || event.key === ',') {
        appendNumber('.');
    } else if (event.key === 'Enter' || event.key === '=') {
        event.preventDefault();
        calculate();
    } else if (event.key === 'Backspace') {
        event.preventDefault();
        deleteLast();
    } else if (event.key === 'Escape') {
        clearDisplay();
    }
});
