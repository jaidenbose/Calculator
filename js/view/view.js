const CalculatorView = (() => {
    const historyDisplay = document.getElementById('history-display');
    const mainDisplay = document.getElementById('main-display');
    const buttons = document.querySelectorAll('button[data-value]');
    const equals = document.getElementById('equals');
    const undo = document.getElementById('undo');
    const reset = document.getElementById('reset');

    const bindButtonClick = (callback) => {
        buttons.forEach(button => {
            button.addEventListener('click', () => {
                const value = button.getAttribute('data-value');
                callback(value);
            });
        });
    };

    const bindEqualsClick = (callback) => {
        equals.addEventListener('click', callback);
    };

    const bindUndoClick = (callback) => {
        undo.addEventListener('click', callback);
    };

    const bindResetClick = (callback) => {
        reset.addEventListener('click', callback);
    };

    const updateDisplay = (main, history = '') => {
        mainDisplay.textContent = main;
        historyDisplay.textContent = history;
    };

    return {
        bindButtonClick,
        bindEqualsClick,
        bindUndoClick,
        bindResetClick,
        updateDisplay,
    };
})();
