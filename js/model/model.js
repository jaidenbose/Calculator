const CalculatorModel = (() => {
    let current = '';
    let operator = '';
    let previous = '';
    let history = '';

    const calculate = () => {
        const prev = parseFloat(previous);
        const curr = parseFloat(current);
        if (isNaN(prev) || isNaN(curr)) return '';
        switch (operator) {
            case '+': return (prev + curr).toString();
            case '-': return (prev - curr).toString();
            case '*': return (prev * curr).toString();
            case '/': return curr !== 0 ? (prev / curr).toString() : 'Error';
            default: return '';
        }
    };

    return {
        setInput(value) {
            if ('+-*/'.includes(value)) {
                if (current) {
                    operator = value;
                    previous = current;
                    current = '';
                    history = `${previous} ${operator}`;
                }
            } else if (value === 'C') {
                current = '';
                previous = '';
                operator = '';
                history = '';
            } else {
                current += value;
            }
        },
        undo() {
            current = current.slice(0, -1);
        },
        reset() {
            current = '';
            previous = '';
            operator = '';
            history = '';
        },
        computeResult() {
            if (operator && previous && current) {
                const expression = `${previous} ${operator} ${current}`;
                current = calculate();
                previous = '';
                history = `${expression} =`;
                operator = '';
            }
        },
        getDisplayValue() {
            return {
                main: current || '0',
                history: history,
            };
        }
    };
})();
