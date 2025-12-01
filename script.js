cat > script.js << 'EOF'
// 简单的交互功能
console.log("CI/CD项目已加载");

function updateStatus(text, isSuccess) {
    const statusElement = document.getElementById('status');
    statusElement.textContent = text;
    
    if (isSuccess) {
        statusElement.className = 'status-success';
        statusElement.textContent = '✅ ' + text;
    } else {
        statusElement.className = 'status-failure';
        statusElement.textContent = '❌ ' + text;
    }
}

function simulateTest() {
    console.log("模拟测试运行...");
    updateStatus("测试运行中...", true);
    
    // 模拟测试过程
    setTimeout(() => {
        updateStatus("所有测试通过！", true);
        
        // 更改标题颜色以示成功
        document.getElementById('title').style.color = '#27ae60';
    }, 1000);
}

function simulateFailure() {
    console.log("模拟测试失败...");
    updateStatus("测试失败！发现错误", false);
    
    // 更改标题颜色以示失败
    document.getElementById('title').style.color = '#e74c3c';
}

// 绑定按钮事件
document.addEventListener('DOMContentLoaded', function() {
    const testButton = document.getElementById('test-button');
    const failButton = document.getElementById('fail-button');
    
    if (testButton) {
        testButton.addEventListener('click', simulateTest);
    }
    
    if (failButton) {
        failButton.addEventListener('click', simulateFailure);
    }
    
    console.log("事件绑定完成");
});

// 导出函数供测试使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        updateStatus,
        simulateTest,
        simulateFailure
    };
}
EOF
