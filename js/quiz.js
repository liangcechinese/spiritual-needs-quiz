// 测试逻辑控制器
class QuizController {
    constructor() {
        this.currentQuestionIndex = 0;
        this.answers = [];
        // 等待DOM加载完成
        if (document.readyState === 'loading' || document.readyState === 'interactive') {
            document.addEventListener('DOMContentLoaded', () => this.init());
        } else {
            this.init();
        }
    }

    init() {
        this.totalNum = document.getElementById('totalNum');
        this.currentNum = document.getElementById('currentNum');
        this.progressFill = document.getElementById('progressFill');
        this.questionContainer = document.getElementById('questionContainer');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.toast = document.getElementById('toast');

        // 初始化答案数组
        this.answers = new Array(questions.length).fill(null);

        // 设置总题数
        this.totalNum.textContent = questions.length;

        // 绑定事件
        this.prevBtn.addEventListener('click', () => this.prevQuestion());
        this.nextBtn.addEventListener('click', () => this.nextQuestion());

        // 显示第一题
        this.showQuestion(0);
    }

    showQuestion(index) {
        if (index < 0 || index >= questions.length) return;

        this.currentQuestionIndex = index;
        const question = questions[index];

        // 更新进度
        this.updateProgress(index);

        // 更新题目编号
        this.currentNum.textContent = index + 1;

        // 清空容器
        this.questionContainer.innerHTML = '';

        // 创建题目元素
        const questionText = document.createElement('div');
        questionText.className = 'question-text';
        questionText.textContent = `${index + 1}. ${question.text}`;
        this.questionContainer.appendChild(questionText);

        // 创建选项容器
        const optionsContainer = document.createElement('div');
        optionsContainer.className = 'options-container';

        // 根据题目类型创建选项
        if (question.type === 'yesno') {
            // 是/否题
            const yesBtn = this.createOptionBtn('是', 1, index);
            const noBtn = this.createOptionBtn('否', 0, index);

            optionsContainer.appendChild(yesBtn);
            optionsContainer.appendChild(noBtn);
        } else if (question.type === 'choice') {
            // 多选题
            question.options.forEach((option, optionIndex) => {
                const btn = this.createOptionBtn(option, optionIndex, index);
                optionsContainer.appendChild(btn);
            });
        }

        this.questionContainer.appendChild(optionsContainer);

        // 更新按钮状态
        this.updateButtons();
    }

    createOptionBtn(text, value, questionIndex) {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = text;

        // 如果已经选择了此选项，标记为选中
        if (this.answers[questionIndex] === value) {
            btn.classList.add('selected');
        }

        btn.addEventListener('click', () => {
            // 取消之前的选中状态
            const allButtons = this.questionContainer.querySelectorAll('.option-btn');
            allButtons.forEach(b => b.classList.remove('selected'));

            // 标记当前按钮为选中
            btn.classList.add('selected');

            // 保存答案
            this.answers[questionIndex] = value;

            // 更新按钮状态
            this.updateButtons();

            // 显示提示
            this.showToast('答案已保存');
        });

        return btn;
    }

    updateButtons() {
        // 更新上一题按钮
        this.prevBtn.disabled = this.currentQuestionIndex === 0;

        // 更新下一题按钮
        const currentAnswer = this.answers[this.currentQuestionIndex];
        const isLastQuestion = this.currentQuestionIndex === questions.length - 1;

        if (isLastQuestion) {
            this.nextBtn.textContent = '查看结果';
            this.nextBtn.disabled = currentAnswer === null;
        } else {
            this.nextBtn.textContent = '下一题';
            this.nextBtn.disabled = currentAnswer === null;
        }
    }

    updateProgress(index) {
        const progress = ((index + 1) / questions.length) * 100;
        this.progressFill.style.width = `${progress}%`;
    }

    prevQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.showQuestion(this.currentQuestionIndex - 1);
        }
    }

    nextQuestion() {
        // 检查是否已回答当前题目
        if (this.answers[this.currentQuestionIndex] === null) {
            this.showToast('请先选择一个答案', true);
            return;
        }

        if (this.currentQuestionIndex < questions.length - 1) {
            this.showQuestion(this.currentQuestionIndex + 1);
        } else {
            // 最后一题，计算结果并跳转
            this.calculateAndShowResult();
        }
    }

    calculateAndShowResult() {
        // 计算各维度得分
        const dimensionScores = new Array(10).fill(0);
        const dimensionCounts = new Array(10).fill(0);

        questions.forEach((question, index) => {
            const answer = this.answers[index];
            if (answer !== null) {
                if (question.type === 'choice' && question.dimensions) {
                    // 多选题，根据选择的选项增加对应维度的分数
                    const dimensionIndex = question.dimensions[answer];
                    if (dimensionIndex !== undefined) {
                        dimensionScores[dimensionIndex] += 1;
                        dimensionCounts[dimensionIndex] += 1;
                    }
                } else if (question.dimension !== undefined) {
                    // 单维度题
                    let score = answer;
                    if (question.reverse) {
                        score = 1 - score;
                    }
                    dimensionScores[question.dimension] += score;
                    dimensionCounts[question.dimension] += 1;
                }
            }
        });

        // 计算百分比
        const percentages = dimensionScores.map((score, index) => {
            const count = dimensionCounts[index];
            if (count === 0) return 0;
            return Math.round((score / count) * 100);
        });

        // 保存结果到 sessionStorage
        const result = {
            percentages: percentages,
            answers: this.answers
        };
        sessionStorage.setItem('quizResult', JSON.stringify(result));

        // 跳转到结果页面
        window.location.href = 'result.html';
    }

    showToast(message, isError = false) {
        this.toast.textContent = message;
        this.toast.className = isError ? 'toast error show' : 'toast show';

        setTimeout(() => {
            this.toast.classList.remove('show');
        }, 2000);
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    new QuizController();
});
