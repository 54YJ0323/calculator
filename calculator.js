document.addEventListener('DOMContentLoaded', function() {
    // 检查用户是否已登录
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        window.location.href = 'login.html';
    }

    // 获取DOM元素
    const historyElement = document.getElementById('history');
    const resultElement = document.getElementById('result');
    const logoutBtn = document.getElementById('logoutBtn');
    const numberButtons = document.querySelectorAll('.number-btn');
    const operatorButtons = document.querySelectorAll('.operator-btn');
    const functionButtons = document.querySelectorAll('.function-btn');
    const equalsButton = document.querySelector('.equals-btn');

    // 计算器状态
    let currentValue = '0'; // 当前显示的值（初始为0）
    let previousValue = ''; // 上一个操作数
    let operation = null; // 当前选中的运算符
    let shouldResetScreen = false;//是否需要重置显示区域

    // 退出登录
    logoutBtn.addEventListener('click', function() {    
        localStorage.removeItem('currentUser');//移除localStorage中的当前用户
        window.location.href = 'login.html';
    });

    // 数字按钮事件
    numberButtons.forEach(button => {
        button.addEventListener('click', () => {
            const number = button.getAttribute('data-number');
            inputNumber(number);
        });
    });

    // 运算符按钮事件
    operatorButtons.forEach(button => {
        button.addEventListener('click', () => {
            const action = button.getAttribute('data-action');
            chooseOperation(action);
        });
    });

    // 功能按钮事件
    functionButtons.forEach(button => {
        button.addEventListener('click', () => {
            const action = button.getAttribute('data-action');
            performAction(action);
        });
    });

    // 等于按钮事件
    equalsButton.addEventListener('click', calculate);

    // 数字输入函数
    function inputNumber(number) {
        if (currentValue === '0' || shouldResetScreen) {
            currentValue = '';
            shouldResetScreen = false;//防止重复清空，无法拼接多位数
        }

        if (number === '.') {
            // 限制小数点只能输入一次
            if (currentValue.includes('.')) return;
            // 如果当前值为空，先添加0
            if (currentValue === '') {
                currentValue = '0';
            }
        }

        currentValue += number;
        updateDisplay();
    }

    // 选择运算符函数
    function chooseOperation(op) {
        if (operation !== null) calculate(); // 如果已有运算符，则先计算上一次的结果

        previousValue = currentValue;
        operation = op;
        shouldResetScreen = true;

        // 更新历史记录（显示上一个操作数和运算符）
        historyElement.textContent = `${previousValue} ${getOperationSymbol(op)}`;
    }

    // 执行计算函数
    function calculate() {
         // 如果没有选中运算符或需要重置显示，则不执行计算
        if (operation === null || shouldResetScreen) return;

        let computation;
        const prev = parseFloat(previousValue);// 将上一个操作数转为数字
        const current = parseFloat(currentValue);// 将当前操作数转为数字
        const currentDisplay = currentValue;// 保存当前显示的字符串（用于历史记录）

         // 如果转换失败（非数字），则不执行计算
        if (isNaN(prev) || isNaN(current)) return;//“非数字”（Not a Number）

        switch (operation) {
            case 'add':
                computation = prev + current;
                break;
            case 'subtract':
                computation = prev - current;
                break;
            case 'multiply':
                computation = prev * current;
                break;
            case 'divide':
                if (current === 0) {
                    alert('除数不能为零');
                    clear();
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }

        // 处理小数点精度问题：先将计算结果保留10位小数，再转换为浮点数
        computation = parseFloat(computation.toFixed(10));

        currentValue = computation.toString();// 将计算结果转换为字符串，用于显示在计算器屏幕上
        historyElement.textContent = `${previousValue} ${getOperationSymbol(operation)} ${currentDisplay} =`;
        operation = null;
        previousValue = '';
        shouldResetScreen = true;


        updateDisplay();
    }

    // 执行功能操作
    function performAction(action) {
        switch (action) {
            case 'clear':
                clear();
                break;
            case 'backspace':
                backspace();
                break;
            case 'percentage':
                percentage();
                break;
            case 'sign':
                toggleSign();
                break;
        }
    }

    // 清除函数
    function clear() {
        currentValue = '0';
        previousValue = '';
        operation = null;
        historyElement.textContent = '';
        updateDisplay();
    }

    // 退格函数
    function backspace() {
        if (currentValue.length === 1) {
             // 如果当前值只有一位，删除后重置为0
            currentValue = '0';
        } else {
             // 否则删除最后一位（用slice截取从0到倒数第二位）
            currentValue = currentValue.slice(0, -1);
        }
        updateDisplay();
    }

    // 百分比函数
    function percentage() {
        currentValue = (parseFloat(currentValue) / 100).toString();//将当前值转换为浮点数，除以100转换为百分比，再转换为字符串
        updateDisplay();
    }

    // 正负号切换函数
    function toggleSign() {
        currentValue = (parseFloat(currentValue) * -1).toString();//将当前值转换为浮点数，乘以-1，再转换为字符串
        updateDisplay();
    }

    // 更新显示函数
    function updateDisplay() {
        resultElement.textContent = currentValue;
    }

    // 获取运算符符号
    function getOperationSymbol(op) {
        switch (op) {
            case 'add':
                return '+';
            case 'subtract':
                return '-';
            case 'multiply':
                return '×';
            case 'divide':
                return '÷';
            default:
                return '';
        }
    }
});