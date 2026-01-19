// 選取DOM元素
const recordForm = document.getElementById('record-form');
const recordList = document.getElementById('record-list');

// 監聽表單提交事件
recordForm.addEventListener('submit', function(event) {
    event.preventDefault(); // 防止表單刷新頁面

    // 獲取輸入值
    const prizeInput = document.getElementById('prize');
    const quantityInput = document.getElementById('quantity');
    const prize = prizeInput.value.trim();
    const quantity = quantityInput.value.trim();

    if (prize && quantity) {
        // 建立新的記錄項目
        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <span>${prize} - ${quantity}個</span>
            <button class="delete-btn">刪除</button>
        `;

        // 添加刪除功能
        listItem.querySelector('.delete-btn').addEventListener('click', function() {
            recordList.removeChild(listItem);
        });

        // 將項目加入列表
        recordList.appendChild(listItem);

        // 清空輸入框
        prizeInput.value = '';
        quantityInput.value = '';
    }
});