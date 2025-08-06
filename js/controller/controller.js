const CalculatorController = ((model, view) => {
    const updateView = () => {
        const display = model.getDisplayValue();
        view.updateDisplay(display.main, display.history);
    };

    const handleInput = (value) => {
        model.setInput(value);
        updateView();
    };

    const handleEquals = () => {
        model.computeResult();
        updateView();
    };

    const handleUndo = () => {
        model.undo();
        updateView();
    };

    const handleReset = () => {
        model.reset();
        updateView();
    };

    const init = () => {
        view.bindButtonClick(handleInput);
        view.bindEqualsClick(handleEquals);
        view.bindUndoClick(handleUndo);
        view.bindResetClick(handleReset);
        updateView();
    };

    return { init };
})(CalculatorModel, CalculatorView);

CalculatorController.init();
