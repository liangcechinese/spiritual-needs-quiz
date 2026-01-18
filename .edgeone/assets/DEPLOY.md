# 部署信息

## EdgeOne Pages 部署成功！

### 项目信息
- **项目名称**: spiritual-needs-quiz
- **项目ID**: pages-r0bluffzoj0u
- **部署ID**: pcfp8sie50
- **部署环境**: Production (生产环境)
- **部署区域**: Global (全球)

### 访问地址
🌐 **网站URL**: https://spiritual-needs-quiz.edgeone.cool

### 控制台
📊 **控制台链接**: https://console.tencentcloud.com/edgeone/pages/project/pages-r0bluffzoj0u/deployment/pcfp8sie50

---

## 重新部署

### 方法一：使用 EdgeOne CLI（推荐）

```bash
cd spiritual-needs-quiz
npx edgeone pages deploy -t "OV+7pK1vFFuLKIDTgD7dqxT5Mw09RgKFy1U7o+I0wMU=" -n "spiritual-needs-quiz"
```

### 方法二：使用 npm script

在 package.json 中添加部署脚本：

```json
{
  "scripts": {
    "deploy": "edgeone pages deploy -t \"OV+7pK1vFFuLKIDTgD7dqxT5Mw09RgKFy1U7o+I0wMU=\" -n \"spiritual-needs-quiz\""
  }
}
```

然后运行：
```bash
npm run deploy
```

---

## 项目特性

✅ 完整的功能实现
- 60道精选题目
- 10大精神维度评估
- 环形图可视化结果
- 响应式设计

✅ 技术栈
- 纯 HTML/CSS/JavaScript
- 无需后端服务
- Canvas API 绘制图表
- SessionStorage 存储测试数据

✅ 部署特点
- 静态网站托管
- 全球 CDN 加速
- 自动 HTTPS
- 快速部署

---

## 注意事项

⚠️ **测试数据存储**
- 测试答案临时存储在浏览器的 sessionStorage 中
- 刷新结果页面会丢失测试结果
- 需要重新测试才能再次查看结果

⚠️ **测试局限性**
- 本测试仅供参考，不可作为专业心理诊断
- 请根据真实感受作答
- 建议结合个人经验和专业建议

---

## 维护和更新

### 更新题目
编辑 `js/questions.js` 文件中的 questions 数组。

### 修改样式
编辑 `css/style.css` 文件。

### 更新页面
编辑对应的 HTML 文件（index.html, quiz.html, result.html）。

---

## 技术支持

如有问题，请联系：
- EdgeOne Pages 文档: https://cloud.tencent.com/document/product/1552
- 项目 GitHub: [待添加]

---

**部署日期**: 2026-01-17
**版本**: 1.0.0
