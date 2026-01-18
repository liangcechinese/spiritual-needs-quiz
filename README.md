# 精神需求测试网站

这是一个基于HTML/CSS/JavaScript开发的在线心理测试网站，旨在评估用户在10个核心精神维度上的倾向性。

## 功能特性

- 📊 10大精神维度评估：意义、爱、连接、成长、创造、权力、乐趣、安全感、自由、贡献
- 🎯 60道精选题目，全面评估用户的精神需求
- 📈 直观的环形图表展示测试结果
- 🎨 现代化的UI设计，支持响应式布局
- ⚡ 纯前端实现，无需后端服务
- 📱 移动端友好，自适应各种屏幕尺寸

## 项目结构

```
spiritual-needs-quiz/
├── index.html          # 首页
├── quiz.html           # 测试页面
├── result.html         # 结果页面
├── css/
│   └── style.css       # 全局样式
├── js/
│   ├── questions.js    # 题目数据
│   ├── quiz.js         # 测试逻辑
│   └── result.js       # 结果计算和展示
├── assets/             # 静态资源（可选）
└── README.md           # 项目说明
```

## 如何部署

### 方式一：直接打开

直接用浏览器打开 `index.html` 文件即可使用。

### 方式二：本地服务器

```bash
# 使用 Python
python -m http.server 8000

# 使用 Node.js (需要安装 http-server)
npx http-server

# 然后访问 http://localhost:8000
```

### 方式三：部署到 EdgeOne Pages

使用 EdgeOne Pages MCP 工具进行部署：

1. 确保 EdgeOne Pages MCP 已配置
2. 运行部署命令
3. 按照提示完成部署

### 方式四：其他托管平台

可以部署到任何静态网站托管平台：
- GitHub Pages
- Vercel
- Netlify
- Cloudflare Pages
- 等等

## 使用说明

1. **开始测试**：点击首页的"开始测试"按钮
2. **回答问题**：逐题回答60道问题，每题选择最符合你感受的选项
3. **查看结果**：完成测试后，查看10个维度的分布图和详细解读

## 技术栈

- HTML5 - 页面结构
- CSS3 - 样式和动画
- JavaScript (ES6+) - 交互逻辑
- Canvas API - 绘制环形图

## 浏览器兼容性

- Chrome/Edge (推荐)
- Firefox
- Safari
- 移动端浏览器

## 注意事项

- 本测试仅供参考，不可作为专业心理诊断
- 请根据真实感受作答，结果会更准确
- 测试数据存储在本地浏览器的 sessionStorage 中，刷新结果页会丢失

## 许可证

MIT License

## 作者

基于 https://www.arealme.com/spiritual-needs-quiz/ 的设计理念开发

---

**享受测试，了解自己！** 🧘‍♂️
