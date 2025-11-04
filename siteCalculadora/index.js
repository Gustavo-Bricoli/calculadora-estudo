const display = document.getElementById('displayContainer');

//funcoes

const operators = ['+', '-', '*', '/', '%'];
const parenteses = ['(', ')'];
let currValue = '';
let operations = [];

function handleInteraction(value){
    console.log(value);
    if (operators.includes(value)){
        handleOperator(value);
    }
    else if(value === '(' || value ===')') {
        handleParenthesis(value);
    } else {
        handleNumeric(value);
    }
    updateUI();
    console.log(operations)
}

function handleReset(){
    currValue = '';
    operations = [];
    updateUI();
}

function handleNumeric(value) {
    if (value === '.' && currValue.includes('.')){ return }
    currValue += value;
}

function handleOperator(value) {
    const lastItem = operations[operations.length - 1];

    if (!currValue && lastItem !== ')') {
        return;
    }

    if (currValue) {
        operations.push(currValue);
        currValue = '';
    }

    operations.push(value);
}


function handleParenthesis(value) {
    const lastItem = operations[operations.length - 1];

    if (value === '(') {
        // Pode abrir se for início, depois de operador ou outro '('
        if (
            operations.length === 0 ||
            operators.includes(lastItem) ||
            lastItem === '('
        ) {
            operations.push(value);
            currValue = '';
        }
    }

    else if (value === ')') {
        const openCount = operations.filter(v => v === '(').length;
        const closeCount = operations.filter(v => v === ')').length;
        const hasOpen = openCount > closeCount;
        const lastIsOperator = operators.includes(lastItem);

        if (hasOpen &&(currValue ||(!lastIsOperator && lastItem !== '('))) {
            if (currValue) {
                operations.push(currValue);
                currValue = '';
            }

            operations.push(value);
        }
    }

    updateUI();
}




/*function handleSolve(){

    if(operations.length === 0) { return }
    let finalAmount = operations[0];
    let prevOperator = null;
    if (!currValue){
        operations.pop();
    } else {
        operations.push(currValue);
        currValue = '';
    }
    for (let i=1; i < operations.length; i++){
        if (i % 2 === 0) {
            //numeric
            finalAmount = eval(`${finalAmount} ${prevOperator} ${operations[i]}`);
        } else {
            //operator
            prevOperator = operations[i];
        }
    }
    operations = [];
    currValue = finalAmount.toFixed(2);
    updateUI();
}*/ //nao respeita PEMDAS

function handleSolve() {
    if (!currValue && operations.length === 0) return;
    if (currValue) {
        operations.push(currValue);
        currValue = '';
    }

    const expression = operations.join(' ');

    try {
        const result = eval(expression);
        operations = [];
        currValue = parseFloat(result.toFixed(2)); // arredonda e converte de volta pra número
        updateUI();
    } catch (error) {
        display.innerText = "Erro";
        operations = [];
        currValue = '';
    }
}


function updateUI(){
    const displayString = operations.join(' ') + ' ' + currValue;
    display.innerText = displayString.trim() ? displayString : '0';
}