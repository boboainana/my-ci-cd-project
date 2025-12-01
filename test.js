cat > test.js << 'EOF'
#!/usr/bin/env node
// CI/CD 自动化测试脚本
console.log('='.repeat(60));
console.log('🧪 CI/CD 自动化测试开始');
console.log('='.repeat(60));

// 导入要测试的函数
let functions;
try {
    functions = require('./script.js');
    console.log('✅ 成功加载 script.js 模块');
} catch (error) {
    console.log('❌ 无法加载 script.js:', error.message);
    process.exit(1);
}

// 测试计数器
let testsPassed = 0;
let testsFailed = 0;

// 测试1：检查函数是否存在
console.log('\n📋 测试1: 检查必需函数是否存在');
const requiredFunctions = ['updateStatus', 'simulateTest', 'simulateFailure'];

requiredFunctions.forEach(funcName => {
    if (typeof functions[funcName] === 'function') {
        console.log(`   ✅ ${funcName}() 函数存在`);
        testsPassed++;
    } else {
        console.log(`   ❌ ${funcName}() 函数不存在`);
        testsFailed++;
    }
});

// 测试2：检查文件是否存在
console.log('\n📋 测试2: 检查项目文件完整性');
const requiredFiles = ['index.html', 'style.css', 'script.js', 'package.json'];
const fs = require('fs');

requiredFiles.forEach(fileName => {
    if (fs.existsSync(fileName)) {
        console.log(`   ✅ ${fileName} 文件存在`);
        testsPassed++;
    } else {
        console.log(`   ❌ ${fileName} 文件不存在`);
        testsFailed++;
    }
});

// 测试3：检查HTML结构
console.log('\n📋 测试3: 验证HTML结构');
try {
    const htmlContent = fs.readFileSync('index.html', 'utf8');
    
    const checks = [
        { name: 'DOCTYPE声明', check: htmlContent.includes('<!DOCTYPE html>') },
        { name: 'HTML标签', check: htmlContent.includes('<html') && htmlContent.includes('</html>') },
        { name: 'HEAD标签', check: htmlContent.includes('<head>') && htmlContent.includes('</head>') },
        { name: 'BODY标签', check: htmlContent.includes('<body>') && htmlContent.includes('</body>') },
        { name: '标题', check: htmlContent.includes('<title>') },
        { name: 'CSS链接', check: htmlContent.includes('style.css') },
        { name: 'JS脚本', check: htmlContent.includes('script.js') }
    ];
    
    checks.forEach(check => {
        if (check.check) {
            console.log(`   ✅ ${check.name} 正确`);
            testsPassed++;
        } else {
            console.log(`   ❌ ${check.name} 有问题`);
            testsFailed++;
        }
    });
} catch (error) {
    console.log(`   ❌ 无法读取HTML文件: ${error.message}`);
    testsFailed++;
}

// 测试结果汇总
console.log('\n' + '='.repeat(60));
console.log('📊 测试结果汇总');
console.log('='.repeat(60));
console.log(`总测试数: ${testsPassed + testsFailed}`);
console.log(`通过: ${testsPassed}`);
console.log(`失败: ${testsFailed}`);
console.log(`通过率: ${((testsPassed / (testsPassed + testsFailed)) * 100).toFixed(1)}%`);

if (testsFailed > 0) {
    console.log('\n❌ CI/CD流水线失败：有未通过的测试');
    console.log('💡 请修复问题后重新提交');
    process.exit(1); // 非零退出码表示失败
} else {
    console.log('\n✅ 所有测试通过！');
    console.log('🚀 CI/CD流水线将继续进行下一步');
    process.exit(0); // 零退出码表示成功
}
EOF
