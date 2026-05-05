let display = document.getElementById('display');
let displayValue = '';

function appendNumber(num) {
    displayValue += num;
    updateDisplay();
}

function appendOperator(op) {
    // Prevent multiple operators in a row
    if (displayValue === '' || displayValue.slice(-1) === '+' || displayValue.slice(-1) === '-' || displayValue.slice(-1) === '−' || displayValue.slice(-1) === '×' || displayValue.slice(-1) === '/') {
        return;
    }
    displayValue += op;
    updateDisplay();
}

function clearDisplay() {
    displayValue = '';
    updateDisplay();
}

function deleteLast() {
    displayValue = displayValue.slice(0, -1);
    updateDisplay();
}

function calculate() {
    if (displayValue === '') {
        return;
    }

    try {
        // Replace frog-themed operators with standard ones
        let expression = displayValue
            .replace(/−/g, '-')
            .replace(/×/g, '*')
            .replace(/,/g, '.');
        
        let result = eval(expression);
        
        // Round to avoid floating point errors
        result = Math.round(result * 100000000) / 100000000;
        
        displayValue = result.toString();
        updateDisplay();
    } catch (error) {
        display.value = '🐸 Error';
        displayValue = '';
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