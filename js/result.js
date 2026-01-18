// 结果页面逻辑控制器
class ResultController {
    constructor() {
        this.loading = document.getElementById('loading');
        this.dimensionsList = document.getElementById('dimensionsList');
        this.retestBtn = document.getElementById('retestBtn');
        this.canvas = document.getElementById('resultChart');

        // AI 分析相关元素
        this.aiAnalyzeBtn = document.getElementById('aiAnalyzeBtn');
        this.aiLoading = document.getElementById('aiLoading');
        this.aiResult = document.getElementById('aiResult');
        this.aiResultContent = document.getElementById('aiResultContent');

        // 后端 API 地址（根据环境自动选择）
        this.API_BASE_URL = currentConfig.apiBaseUrl;

        this.retestBtn.addEventListener('click', () => {
            window.location.href = 'index.html';
        });

        // AI 分析按钮事件
        this.aiAnalyzeBtn.addEventListener('click', () => {
            this.getAIAnalysis();
        });

        this.init();
    }

    init() {
        // 检查是否有结果数据
        const resultData = sessionStorage.getItem('quizResult');

        if (!resultData) {
            alert('没有测试结果，请先完成测试！');
            window.location.href = 'index.html';
            return;
        }

        const result = JSON.parse(resultData);
        this.percentages = result.percentages;

        // 隐藏加载动画
        this.loading.style.display = 'none';

        // 绘制饼图
        this.drawChart();

        // 显示维度列表
        this.displayDimensions();
    }

    drawChart() {
        const ctx = this.canvas.getContext('2d');
        const width = 400;
        const height = 400;
        const centerX = width / 2;
        const centerY = height / 2;
        const radius = Math.min(centerX, centerY) - 20;

        // 设置canvas大小
        this.canvas.width = width;
        this.canvas.height = height;

        const colors = [
            '#FF6384', // 意义 - 红色
            '#36A2EB', // 爱 - 蓝色
            '#FFCE56', // 连接 - 黄色
            '#4BC0C0', // 成长 - 青色
            '#9966FF', // 创造 - 紫色
            '#FF9F40', // 权力 - 橙色
            '#FF6384', // 乐趣 - 粉色
            '#C9CBCF', // 安全感 - 灰色
            '#7BC225', // 自由 - 绿色
            '#E67E22'  // 贡献 - 棕色
        ];

        const labels = dimensions.map(d => d.name);
        const data = this.percentages;

        let startAngle = -0.5 * Math.PI; // 从顶部开始

        // 绘制饼图
        data.forEach((value, index) => {
            const sliceAngle = (value / 100) * 2 * Math.PI;
            const endAngle = startAngle + sliceAngle;

            // 绘制扇形
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.arc(centerX, centerY, radius, startAngle, endAngle);
            ctx.closePath();

            ctx.fillStyle = colors[index];
            ctx.fill();

            // 绘制边框
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.stroke();

            startAngle = endAngle;
        });

        // 绘制中心圆（制作成环形图）
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius * 0.5, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.fillStyle = '#ffffff';
        ctx.fill();

        // 在中心绘制文字
        ctx.fillStyle = '#333333';
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('精神需求', centerX, centerY - 15);
        ctx.font = '18px Arial';
        ctx.fillText('分布图', centerX, centerY + 15);

        // 绘制图例
        this.drawLegend(ctx, colors, labels, data, width);
    }

    drawLegend(ctx, colors, labels, data, width) {
        const legendX = width + 20;
        const legendY = 50;
        const itemHeight = 30;

        // 创建一个更大的canvas来容纳图例
        const legendCanvas = document.createElement('canvas');
        legendCanvas.width = 800;
        legendCanvas.height = 400;
        const legendCtx = legendCanvas.getContext('2d');

        // 绘制饼图到新canvas
        legendCtx.drawImage(this.canvas, 0, 0);

        // 绘制图例
        colors.forEach((color, index) => {
            const y = 30 + index * itemHeight;
            const x = 420;

            // 绘制色块
            legendCtx.fillStyle = color;
            legendCtx.fillRect(x, y, 20, 20);

            // 绘制标签
            legendCtx.fillStyle = '#333333';
            legendCtx.font = '14px Arial';
            legendCtx.textAlign = 'left';
            legendCtx.textBaseline = 'middle';
            legendCtx.fillText(`${labels[index]}: ${data[index]}%`, x + 30, y + 10);
        });

        // 替换原canvas
        this.canvas.width = legendCanvas.width;
        this.canvas.height = legendCanvas.height;
        this.canvas.getContext('2d').drawImage(legendCanvas, 0, 0);
    }

    displayDimensions() {
        this.dimensionsList.innerHTML = '';

        // 将百分比和维度信息组合
        const dimensionResults = dimensions.map((dimension, index) => ({
            ...dimension,
            percentage: this.percentages[index]
        }));

        // 按百分比降序排序
        dimensionResults.sort((a, b) => b.percentage - a.percentage);

        dimensionResults.forEach(result => {
            const item = document.createElement('div');
            item.className = 'dimension-item';

            // 如果百分比大于60%，标记为高
            if (result.percentage > 60) {
                item.classList.add('high');
            }

            item.innerHTML = `
                <div class="dimension-name">${result.name}</div>
                <div class="dimension-percent">${result.percentage}%</div>
                <div class="dimension-desc">${result.description}</div>
            `;

            this.dimensionsList.appendChild(item);
        });
    }

    async getAIAnalysis() {
        const resultData = sessionStorage.getItem('quizResult');

        if (!resultData) {
            alert('没有测试结果，请先完成测试！');
            return;
        }

        const result = JSON.parse(resultData);

        // 显示加载状态
        this.aiAnalyzeBtn.style.display = 'none';
        this.aiLoading.style.display = 'block';
        this.aiResult.style.display = 'none';

        try {
            // 调用后端 API
            const response = await fetch(`${this.API_BASE_URL}/analyze`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    percentages: this.percentages,
                    answers: result.answers
                })
            });

            if (!response.ok) {
                throw new Error('获取 AI 分析失败');
            }

            const data = await response.json();

            if (data.success && data.analysis) {
                this.displayAIAnalysis(data.analysis);
            } else {
                throw new Error('分析结果格式错误');
            }

        } catch (error) {
            console.error('AI Analysis Error:', error);

            // 显示错误信息
            this.aiLoading.style.display = 'none';
            this.aiAnalyzeBtn.style.display = 'block';

            // 友好的错误提示
            if (error.message.includes('Failed to fetch')) {
                alert('无法连接到服务器，请确保后端服务已启动。\n\n如果您正在本地开发，请运行：\ncd spiritual-needs-quiz-api && npm start');
            } else {
                alert(`获取 AI 分析失败：${error.message}`);
            }
        }
    }

    displayAIAnalysis(analysis) {
        // 隐藏加载状态
        this.aiLoading.style.display = 'none';
        this.aiResult.style.display = 'block';

        // 将 AI 分析文本转换为 HTML
        const formattedHTML = this.formatAnalysisToHTML(analysis);
        this.aiResultContent.innerHTML = formattedHTML;

        // 平滑滚动到分析结果
        this.aiResult.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    formatAnalysisToHTML(analysis) {
        // 将文本格式转换为 HTML
        let html = analysis;

        // 将 ## 开头的标题转换为 h3
        html = html.replace(/^##\s+(.+)$/gm, '<h3>$1</h3>');

        // 将数字加点的列表转换为 ul li
        html = html.replace(/^\d+\.\s+(.+)$/gm, '<li>$1</li>');

        // 将连续的 li 包裹在 ul 中
        html = html.replace(/(<li>.*<\/li>\n?)+/g, match => {
            return `<ul>${match}</ul>`;
        });

        // 将空行转换为段落间距
        html = html.replace(/\n\n/g, '</p><p>');
        html = `<p>${html}</p>`;

        // 清理空的 p 标签
        html = html.replace(/<p>\s*<\/p>/g, '');
        html = html.replace(/<p>(<h3>|<ul>)/g, '$1');
        html = html.replace(/(<\/h3>|<\/ul>)<\/p>/g, '$1');

        return html;
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    new ResultController();
});
