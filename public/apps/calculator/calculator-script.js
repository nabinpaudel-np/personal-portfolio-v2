let display = document.getElementById('display');
let currentValue = '';

function appendToDisplay(value) {
    currentValue += value;
    display.value = currentValue;
}

function clearDisplay() {
    currentValue = '';
    display.value = '';
}

/**
 * Works out a sum made of numbers, decimals and + - * /, doing * and / before + and -.
 * A minus straight after an operator makes the next number negative (5*-2 = -10).
 * Returns NaN for anything unfinished or malformed, which shows as "Error".
 */
function evaluate(expression) {
    const tokens = expression.match(/\d+\.?\d*|\.\d+|[+\-*/]/g);
    if (!tokens || tokens.join('') !== expression) return NaN;
    let i = 0;

    function number() {
        let sign = 1;
        while (tokens[i] === '-' || tokens[i] === '+') {
            if (tokens[i] === '-') sign = -sign;
            i++;
        }
        const token = tokens[i++];
        if (token === undefined || !/[\d.]/.test(token)) return NaN;
        return sign * parseFloat(token);
    }

    function term() {
        let value = number();
        while (tokens[i] === '*' || tokens[i] === '/') {
            const operator = tokens[i++];
            const next = number();
            value = operator === '*' ? value * next : value / next;
        }
        return value;
    }

    let result = term();
    while (tokens[i] === '+' || tokens[i] === '-') {
        const operator = tokens[i++];
        const next = term();
        result = operator === '+' ? result + next : result - next;
    }
    return i === tokens.length ? result : NaN;
}

function calculateResult() {
    const result = evaluate(currentValue);
    if (Number.isNaN(result)) {
        display.value = 'Error';
        return;
    }
    // Round to 12 significant digits, so binary floating-point leftovers don't show:
    // 1500 * 1.13 gives 1695, not 1694.9999999999998; 0.1 + 0.2 gives 0.3.
    currentValue = parseFloat(result.toPrecision(12)).toString();
    display.value = currentValue;
}

function handleKeyboardEvents(event) {
    switch (event.key) {
        case 'Enter':
            // Stop Enter from also pressing whichever key button has focus (it would add a digit to the result).
            event.preventDefault();
            calculateResult();
            break;
        case 'Escape':
            clearDisplay();
            break;
        case '0':
        case '1':
        case '2':
        case '3':
        case '4':
        case '5':
        case '6':
        case '7':
        case '8':
        case '9':
        case '+':
        case '-':
        case '*':
        case '/':
        case '.':
            appendToDisplay(event.key);
            break;
    }
}

// Add event listeners
document.addEventListener('keydown', handleKeyboardEvents);
