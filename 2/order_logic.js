window.onload = function(){ 
    let a = ''
    let b = ''
    let expressionResult = ''
    let selectedOperation = null
    let dishTotal = 0  // Накопленная сумма заказов

    const outputElement = document.getElementById("result")
    const dishOutputElement = document.getElementById("dish_output")
    const digitButtons = document.querySelectorAll('[id ^= "btn_digit_"]')

    function onDigitButtonClicked(digit) {
        if (!selectedOperation) {
            if ((digit != '.') || (digit == '.' && !a.includes(digit))) { 
                a += digit;
            }
            outputElement.innerHTML = a;
        } 
        else {
            if ((digit != '.') || (digit == '.' && !b.includes(digit))) { 
                b += digit;
                outputElement.innerHTML = b;        
            }
        }
        dishOutputElement.innerHTML = '';
    }

    digitButtons.forEach(button => {
        button.onclick = function() {
            const digitValue = button.innerHTML;
            onDigitButtonClicked(digitValue);
        }
    });

    document.getElementById("btn_op_mult").onclick = function() { 
        if (a === '') return;
        selectedOperation = 'x';
    }
    document.getElementById("btn_op_plus").onclick = function() { 
        if (a === '') return;
        selectedOperation = '+';
    }
    document.getElementById("btn_op_minus").onclick = function() { 
        if (a === '') return;
        selectedOperation = '-';
    }
    document.getElementById("btn_op_div").onclick = function() { 
        if (a === '') return;
        selectedOperation = '/';
    }

    // C — сбрасывает всё включая сумму заказов
    document.getElementById("btn_op_clear").onclick = function() { 
        a = ''
        b = ''
        selectedOperation = null
        expressionResult = ''
        dishTotal = 0
        outputElement.innerHTML = '0'
        dishOutputElement.innerHTML = ''
    }

    document.getElementById("btn_op_equal").onclick = function() { 
        if (a === '' || b === '' || !selectedOperation)
            return
            
        switch(selectedOperation) { 
            case 'x':
                expressionResult = (+a) * (+b)
                break;
            case '+':
                expressionResult = (+a) + (+b)
                break;
            case '-':
                expressionResult = (+a) - (+b)
                break;
            case '/':
                expressionResult = (+a) / (+b)
                break;
            default:
                break;
        }
        
        a = expressionResult.toString()
        b = ''
        selectedOperation = null
        outputElement.innerHTML = a
    }

    // Смена знака +/-
    document.getElementById("btn_op_sign").onclick = function() {
        if (!selectedOperation) {
            if (a === '') return;
            a = (-a).toString();
            outputElement.innerHTML = a;
        } else {
            if (b === '') return;
            b = (-b).toString();
            outputElement.innerHTML = b;
        }
    }

    // Процент %
    document.getElementById("btn_op_percent").onclick = function() {
        if (!selectedOperation) {
            if (a === '') return;
            a = (a / 100).toString();
            outputElement.innerHTML = a;
        } else {
            if (b === '') return;
            b = (b / 100).toString();
            outputElement.innerHTML = b;
        }
    }

    // ЗАКАЗ — накапливает сумму как "+"
    document.getElementById("btn_dish_order").onclick = function() {
        if (a === '' || a === '0') {
            dishOutputElement.innerHTML = "Введите число!";
            return;
        }

        let dishPortions = Number(a);
        dishTotal += dishPortions;

        outputElement.innerHTML = dishTotal;

        a = '';
        b = '';
        selectedOperation = null;
        dishOutputElement.innerHTML = `Заказ добавлен: +${dishPortions}`;
    }
};