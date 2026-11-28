let firstno = null
let operator = null
let currentno = ""

const display = document.querySelector('.screen')

function getOperand(value) {
    currentno += value
    updateDisplay()
}

function getOperator(op) {
    if(currentno === "") {
        return
    }

    let number = Number(currentno)

    if (firstno === null) {
        firstno = number
    } else if (operator !== null) {
        firstno = (performOperation(firstno,number,operator))
    }

    operator = op;
    currentno = ""

    display.value = firstno + operator
}

function performOperation(num1, num2, op) {
    switch(op) {
        case "+": return num1 + num2;
        case "-": return num1 - num2;
        case "*": return num1 * num2;
        case "/": return num2!== 0 ? num1 / num2 : "ERROR";
    }
}

function operate() {
    if (firstno === null || operator === null || currentno === "") {
        return;
    }

    let secondno = Number(currentno)

    let result = performOperation(firstno, secondno, operator)

    display.value = result

    firstno = null
    operator = null
    currentno = String(result)
}

function updateDisplay() {
    if(operator !== null) {
        display.value = firstno + operator + currentno ;
    } else {
        display.value = currentno
    }
}

function clearDisplay() {
    display.value ="0"
    firstno = null
    operator = null
    currentno = ""
}
