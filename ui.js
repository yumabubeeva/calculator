function add (a, b) {
    return a+b;
}
function subtract(a, b) {
    return a-b;
}
function multiply(arr) {
    return arr.reduce((mult, num) => mult*= num, 1);
}
function divide((a,b) => a/b);
function operate(firstNum, secondNum, operator) {
    switch (operator) {
        case "+": add(firstNum, secondNum);
            break;
        case "-":subtract(firstNum, secondNum);
            break;
        case "*":multiply(firstNum, secondNum);
            break;
        case "/":divide(firstNum, secondNum);
            break;
        default:
            break;
    }
}
let firstNum;
let secondNum;
let operator;