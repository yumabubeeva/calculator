let firstNum = '';
let operator;
let num= '';
let shouldReset = false;
const display = document.querySelector('.display-window');
const buttons = document.querySelectorAll('button');
const dotBtn = document.querySelector('.dot');
buttons.forEach(button => button.addEventListener('click', () =>{
   const btn = button.textContent.trim();
   const operators = ['*','/','+','-'];
   const numbers =['1','2','3','4','5','6','7','8','9','0'];
   
   
   if (numbers.includes(btn)) {
    if (shouldReset == true) 
        {num = '';
            firstNum = '';
            display.textContent = '';
            shouldReset = false;}
    num+= btn;
    display.textContent+= btn;
    console.log(typeof(btn));
}
   

   else if (operators.includes(btn)){
    if (display.textContent === '') return;
    if (operators.includes(display.textContent.at(-1))) {
        display.textContent = display.textContent.slice(0, -1);
        
    } 
    else {
        
    
        if (firstNum !== '' && num !== '') 
            { firstNum = operate(Number(firstNum), Number(num), operator); 
                if (firstNum == 'error') {
                    firstNum = '';
                    num = '';
                    display.textContent = 'error';
                    operator =undefined;
                    return;}
                display.textContent = firstNum;
                num = '';
            } 
        else {
             firstNum = num;
        num = ''; 
        
        }
   
    }
    dotBtn.disabled = false;
    operator = btn;
    shouldReset = false;
    display.textContent+= btn;
    
}
   else if (btn == "=") {
       if (firstNum !== '' && num !== '') {
           display.textContent = operate(Number(firstNum), Number(num), operator);
           num = display.textContent;
           firstNum = '';
           operator = undefined;
           shouldReset = true;
           dotBtn.disabled = false;
       }
   }
   else if (btn == 'Clear') {
       clearAll();
   }
   else if (btn == 'Backspace'){
    if (shouldReset == true || display.textContent == 'error') {
        clearAll();
    }
    else if (numbers.includes(display.textContent.at(-1))) {
        num = num.slice(0,-1);
        display.textContent = display.textContent.slice(0, -1);
    }
    else if (operators.includes(display.textContent.at(-1))){
        display.textContent = display.textContent.slice(0, -1);
        operator = undefined;
        num = firstNum;
        firstNum = '';
    }
    else if (display.textContent.at(-1) == '.'){
        
            num = num.slice(0,-1);
        display.textContent = display.textContent.slice(0, -1);
        
        dotBtn.disabled = false;
    }
   
}
 else if (btn == '.'){
    if (shouldReset == true) clearAll();
    if (display.textContent === '' || operators.includes(display.textContent.at(-1))){
        num+="0.";
        display.textContent+="0.";
    }
        else {
            num+= btn;
        display.textContent+=btn;
    }
        button.disabled = true;
    }
   
}));

function add (a, b) {

    return Number((a+b).toFixed(4));
}
function subtract(a, b) {
    return Number((a-b).toFixed(4));
}
function multiply(a,b) {
    return Number((a*b).toFixed(4));
}
function divide(a, b) {
    if (b == 0) {
        shouldReset = true;
        return 'error';}
    else return Number((a/b).toFixed(4));
}
function operate(firstNum, secondNum, operator) {
    switch (operator) {
        case "+": return add(firstNum, secondNum);
        case "-": return subtract(firstNum, secondNum);
        case "*": return multiply(firstNum, secondNum);
        case "/":return divide(firstNum, secondNum);
        default:
            break;
    }
}
function clearAll (){
display.textContent = '';
       firstNum = '';
       num = '';
       shouldReset = false;
       operator = undefined;
       dotBtn.disabled = false;
}
