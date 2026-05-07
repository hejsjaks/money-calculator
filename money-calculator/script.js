function formatNumber(input) {
    let value = input.value.replace(/[^0-9]/g, '');
    input.value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function addIncome(button) {
    const inputs = button.parentElement.querySelectorAll('input');
    const name = inputs[0].value.trim();
    const amount = inputs[1].value.replace(/,/g, '');
    
    if (!name || !amount) {
        alert('이름과 금액을 입력해주세요');
        return;
    }
    
    addItem('income', name, amount);
    inputs[0].value = '';
    inputs[1].value = '';
}

function addExpense(button) {
    const inputs = button.parentElement.querySelectorAll('input');
    const name = inputs[0].value.trim();
    const amount = inputs[1].value.replace(/,/g, '');
    
    if (!name || !amount) {
        alert('이름과 금액을 입력해주세요');
        return;
    }
    
    addItem('expense', name, amount);
    inputs[0].value = '';
    inputs[1].value = '';
}

function addItem(type, name, amount) {
    const list = type === 'income' ? document.getElementById('incomeList') : document.getElementById('expenseList');
    
    const item = document.createElement('div');
    item.style.cssText = 'display: flex; justify-content: space-between; padding: 8px; background-color: #f9f9f9; margin: 5px 0; border-radius: 4px;';
    item.innerHTML = `
        <span>${name}: ${parseInt(amount).toLocaleString()}원</span>
        <button onclick="this.parentElement.remove(); updateTotal()" style="padding: 4px 8px; background-color: #f44336;">삭제</button>
    `;
    
    list.appendChild(item);
    updateTotal();
}



function updateTotal() {
    const incomeItems = Array.from(document.querySelectorAll('#incomeList span')).map(span => {
        const text = span.textContent;
        const amount = text.split(': ')[1].replace(/[^0-9]/g, '');
        return parseInt(amount) || 0;
    });
    
    const expenseItems = Array.from(document.querySelectorAll('#expenseList span')).map(span => {
        const text = span.textContent;
        const amount = text.split(': ')[1].replace(/[^0-9]/g, '');
        return parseInt(amount) || 0;
    });
    
    const totalIncome = incomeItems.reduce((a, b) => a + b, 0);
    const totalExpense = expenseItems.reduce((a, b) => a + b, 0);
    const remaining = totalIncome - totalExpense;
    
    document.getElementById('totalIncome').textContent = totalIncome.toLocaleString() + '원';
    document.getElementById('totalExpense').textContent = totalExpense.toLocaleString() + '원';
    document.getElementById('remaining').textContent = remaining.toLocaleString() + '원';
}