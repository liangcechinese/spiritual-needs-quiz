// 精神需求测试题目数据
// 维度映射: 0=意义, 1=爱, 2=连接, 3=成长, 4=创造, 5=权力, 6=乐趣, 7=安全感, 8=自由, 9=贡献

const questions = [
    // 意义维度题目
    {
        id: 1,
        dimension: 0,
        text: "我清楚地知道自己生活的目标和追求。",
        type: "yesno"
    },
    {
        id: 2,
        dimension: 0,
        text: "即使是很小的事，我也能从中发现其重要性。",
        type: "yesno"
    },
    {
        id: 3,
        dimension: 0,
        text: "我常常觉得日常生活琐碎且缺乏目的。",
        type: "yesno",
        reverse: true
    },
    {
        id: 4,
        dimension: 0,
        text: "我愿意为了一些我认为有意义的事而牺牲短期利益。",
        type: "yesno"
    },
    {
        id: 5,
        dimension: 0,
        text: "我所做的工作/所学的专业让我感觉很有价值。",
        type: "yesno"
    },
    {
        id: 6,
        dimension: 0,
        text: "我更渴望哪种类型的成功？",
        type: "choice",
        options: [
            "在某个领域达到顶尖水平，获得广泛的声誉和尊敬",
            "创造出一种能代表自己独特思想的作品或产品"
        ],
        dimensions: [5, 4] // 权力, 创造
    },

    // 爱维度题目
    {
        id: 7,
        dimension: 1,
        text: "我感到被身边人（如家人、朋友、恋人）深深地爱着。",
        type: "yesno"
    },
    {
        id: 8,
        dimension: 1,
        text: "我愿意花大量时间和精力来维系重要的关系。",
        type: "yesno"
    },
    {
        id: 9,
        dimension: 1,
        text: "表达情感会让我感到不自在。",
        type: "yesno",
        reverse: true
    },
    {
        id: 10,
        dimension: 1,
        text: "身体的亲密接触（如拥抱、亲吻）让我感到安心、幸福。",
        type: "yesno"
    },
    {
        id: 11,
        dimension: 1,
        text: "在你看来，一段理想的情感关系最重要的是什么？",
        type: "choice",
        options: [
            "双方都拥有独立的空间和自由，不被对方束缚",
            "双方无条件的爱、理解和支持",
            "对方能在这段关系中互相促进，变成更好的人",
            "能一起欢笑、玩闹，度过轻松愉快的时光"
        ],
        dimensions: [8, 1, 3, 6] // 自由, 爱, 成长, 乐趣
    },

    // 连接维度题目
    {
        id: 12,
        dimension: 2,
        text: "当我和一群人为一个共同目标努力时，我感到非常满足。",
        type: "yesno"
    },
    {
        id: 13,
        dimension: 2,
        text: "在群体中我常常感到格格不入。",
        type: "yesno",
        reverse: true
    },
    {
        id: 14,
        dimension: 2,
        text: "我是某个社群（如兴趣小组、社区、团队）中活跃的一员。",
        type: "yesno"
    },
    {
        id: 15,
        dimension: 2,
        text: "我感到自己与自然和万物是相连的。",
        type: "yesno"
    },
    {
        id: 16,
        dimension: 2,
        text: "在团队中工作让我感到充满力量。",
        type: "yesno"
    },
    {
        id: 17,
        dimension: 2,
        text: "你更喜欢扮演什么样的团队角色？",
        type: "choice",
        options: [
            "领导者，制定策略和分配任务",
            "推动者，提供新点子和新方案",
            "支持者，协助大家，确保团队和谐",
            "学习者，吸收新知识，不断提升"
        ],
        dimensions: [5, 4, 9, 3] // 权力, 创造, 贡献, 成长
    },

    // 成长维度题目
    {
        id: 18,
        dimension: 3,
        text: "我觉得自己已经定型，很难再有什么改变。",
        type: "yesno",
        reverse: true
    },
    {
        id: 19,
        dimension: 3,
        text: "我主动寻求他人的反馈来帮助自己进步。",
        type: "yesno"
    },
    {
        id: 20,
        dimension: 3,
        text: "我每年都会为自己设定学习或提升的目标。",
        type: "yesno"
    },
    {
        id: 21,
        dimension: 3,
        text: "学习新东西让我感到疲惫。",
        type: "yesno",
        reverse: true
    },
    {
        id: 22,
        dimension: 3,
        text: "我经常反思自己的行为，以求改进。",
        type: "yesno"
    },

    // 创造维度题目
    {
        id: 23,
        dimension: 4,
        text: "我经常有想要把想法变成现实作品的冲动。",
        type: "yesno"
    },
    {
        id: 24,
        dimension: 4,
        text: "我有通过艺术、写作、音乐等方式表达自己的习惯。",
        type: "yesno"
    },
    {
        id: 25,
        dimension: 4,
        text: "我更喜欢遵循指令，而不是自己创造新方案。",
        type: "yesno",
        reverse: true
    },
    {
        id: 26,
        dimension: 4,
        text: "解决问题时，我喜欢提出新颖独特的方案。",
        type: "yesno"
    },
    {
        id: 27,
        dimension: 4,
        text: "我享受从零开始创造一件事物的过程。",
        type: "yesno"
    },

    // 权力维度题目
    {
        id: 28,
        dimension: 5,
        text: "我在竞争中感到兴奋，并渴望获胜。",
        type: "yesno"
    },
    {
        id: 29,
        dimension: 5,
        text: "我希望我对事情的发展拥有发言权和决定权。",
        type: "yesno"
    },
    {
        id: 30,
        dimension: 5,
        text: "被人看重和尊敬对我很重要。",
        type: "yesno"
    },
    {
        id: 31,
        dimension: 5,
        text: "在团队中，我倾向于担任主导者的角色。",
        type: "yesno"
    },
    {
        id: 32,
        dimension: 5,
        text: "你认为社会规则和传统应该如何看待？",
        type: "choice",
        options: [
            "它们是社会的基石，提供了秩序和安全感",
            "它们是束缚，我更愿意追随内心，探索自我",
            "它们就像一本指南，让我知道该怎么做，减少了不确定性",
            "挑战规则是社会进步的动力，我倾向于不断质疑并打破它们"
        ],
        dimensions: [7, 8, 0, 5] // 安全感, 自由, 意义, 权力
    },

    // 乐趣维度题目
    {
        id: 33,
        dimension: 6,
        text: "和我在一起的人常常感到轻松快乐。",
        type: "yesno"
    },
    {
        id: 34,
        dimension: 6,
        text: "我很容易从简单的事物（如美食、好天气）中找到乐趣。",
        type: "yesno"
    },
    {
        id: 35,
        dimension: 6,
        text: "\"幽默\"是我生活中不可或缺的部分。",
        type: "yesno"
    },
    {
        id: 36,
        dimension: 6,
        text: "我经常纯粹为了找乐子而做一些事。",
        type: "yesno"
    },
    {
        id: 37,
        dimension: 6,
        text: "我常常觉得\"玩\"是在浪费时间。",
        type: "yesno",
        reverse: true
    },
    {
        id: 38,
        dimension: 6,
        text: "以下哪一个场景会让你感到最满足、最幸福？",
        type: "choice",
        options: [
            "和志同道合的伙伴畅聊自己的兴趣爱好",
            "得知你的工作正切实地帮助着某些人",
            "完成了一个极具挑战性的目标",
            "与家人或爱人完成了一个温馨的旅行"
        ],
        dimensions: [2, 9, 3, 1] // 连接, 贡献, 成长, 爱
    },

    // 安全感维度题目
    {
        id: 39,
        dimension: 7,
        text: "一个让我身心感到安全的家对我极其重要。",
        type: "yesno"
    },
    {
        id: 40,
        dimension: 7,
        text: "保障和稳定往往是我找工作时最先考虑的。",
        type: "yesno"
    },
    {
        id: 41,
        dimension: 7,
        text: "我对未来不太担心，也觉得没必要提前规划。",
        type: "yesno",
        reverse: true
    },
    {
        id: 42,
        dimension: 7,
        text: "我会为未来的风险（如失业、意外）做准备。",
        type: "yesno"
    },
    {
        id: 43,
        dimension: 7,
        text: "我需要一个稳定的、可预测的生活环境。",
        type: "yesno"
    },
    {
        id: 44,
        dimension: 7,
        text: "假如意外获得一笔奖金，你会选择如何使用？",
        type: "choice",
        options: [
            "存入银行或购买理财",
            "为家人购置礼物",
            "进行一场说走就走的旅行",
            "捐给慈善组织",
            "为自己购买手机/背包/手表等物品"
        ],
        dimensions: [7, 1, 8, 9, 5] // 安全感, 爱, 自由, 贡献, 权力
    },

    // 自由维度题目
    {
        id: 45,
        dimension: 8,
        text: "如果有人替我做决定，我会感到轻松。",
        type: "yesno",
        reverse: true
    },
    {
        id: 46,
        dimension: 8,
        text: "在思想和观点上，我保持独立，不盲从他人。",
        type: "yesno"
    },
    {
        id: 47,
        dimension: 8,
        text: "我可以自主地决定如何生活，这对我至关重要。",
        type: "yesno"
    },
    {
        id: 48,
        dimension: 8,
        text: "我对来自他人的控制非常敏感和抵触。",
        type: "yesno"
    },
    {
        id: 49,
        dimension: 8,
        text: "我宁愿承担自主选择的后果，也不愿被他人安排。",
        type: "yesno"
    },
    {
        id: 50,
        dimension: 8,
        text: "我不喜欢听从别人的指令行事，即便这个人是我的长辈。",
        type: "yesno"
    },

    // 贡献维度题目
    {
        id: 51,
        dimension: 9,
        text: "在团队中，我常常自愿帮助和支持他人。",
        type: "yesno"
    },
    {
        id: 52,
        dimension: 9,
        text: "我关心社会问题，并愿意为之付出行动。",
        type: "yesno"
    },
    {
        id: 53,
        dimension: 9,
        text: "我优先考虑自己的利益，而非他人的需求。",
        type: "yesno",
        reverse: true
    },
    {
        id: 54,
        dimension: 9,
        text: "我看到他人因为我的帮助而变得更好时，我会非常高兴。",
        type: "yesno"
    },
    {
        id: 55,
        dimension: 9,
        text: "利他主义是我的价值观的核心组成部分。",
        type: "yesno"
    },
    {
        id: 56,
        dimension: 9,
        text: "关心他人、为他人付出时让我感到快乐。",
        type: "yesno"
    },

    // 混合题目 - 更多是/否题
    {
        id: 57,
        dimension: 6,
        text: "和我在一起的人常常感到轻松快乐。",
        type: "yesno"
    },
    {
        id: 58,
        dimension: 8,
        text: "如果有人替我做决定，我会感到轻松。",
        type: "yesno",
        reverse: true
    },
    {
        id: 59,
        dimension: 5,
        text: "我在竞争中感到兴奋，并渴望获胜。",
        type: "yesno"
    },
    {
        id: 60,
        dimension: 1,
        text: "我愿意花大量时间和精力来维系重要的关系。",
        type: "yesno"
    }
];

// 维度信息
const dimensions = [
    {
        id: 0,
        name: "意义",
        description: "意义感是一种深层的心理需求，它源于对生命目的和价值的探寻。当这种需求得到满足时，个体会感到自己的生活有明确的方向和目标。"
    },
    {
        id: 1,
        name: "爱",
        description: "爱是人类最基础、最强大的精神需求之一，它关乎深度联结和情感投入。爱让我们感到自己不是孤独的个体，我们的快乐有人分享，痛苦有人分担。"
    },
    {
        id: 2,
        name: "连接",
        description: "连接的需求是关于编织一张属于自我的社会地图。它体现在与志同道合的朋友圈子、文化社群、工作团队中的互动中，获得身份认同和支持系统。"
    },
    {
        id: 3,
        name: "成长",
        description: "成长的需求是人类进步的核心引擎。它基于一个信念：自我不是固定不变的，我们可以通过学习和体验变得更好、更强大、更智慧。"
    },
    {
        id: 4,
        name: "创造",
        description: "创造是人类独有的精神活动，是自我表达和留下印记的根本方式。它远不止于艺术创作，还包括创业、解决问题、设计方案等任何带来新事物的过程。"
    },
    {
        id: 5,
        name: "权力",
        description: "权力的需求是一种对影响力和掌控感的追求。它体现在希望自己的意见被重视、决策被采纳，并能够引导事情朝着自己期望的方向发展。"
    },
    {
        id: 6,
        name: "乐趣",
        description: "乐趣是人类的天性，是精神健康的润滑剂。它强调行为的本身而非其结果，是自发、轻松、充满趣味的。享受当下本身就极具价值。"
    },
    {
        id: 7,
        name: "安全感",
        description: "安全感是其他所有更高层次精神需求的基石。它包括身体安全、经济安全、健康保障、心理安全等。强大的安全感让人感到内心安稳，有勇气去探索世界。"
    },
    {
        id: 8,
        name: "自由",
        description: "自由是自我决定的权力，是\"做自己\"的核心。它意味着我们的行为是出于个人意愿和认同，而不是为了服从、取悦他人或逃避内疚/恐惧。"
    },
    {
        id: 9,
        name: "贡献",
        description: "贡献的需求是一种利他主义的驱动力，希望通过自己的努力使他人受益或让世界变得更好。这种给予和服务的行动本身就能带来深刻的满足感、意义感和连接感。"
    }
];
// 测试逻辑控制器
class QuizController {
    constructor() {
        this.currentQuestionIndex = 0;
        this.answers = [];
        this.init();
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

            // 自动跳转到下一题（如果不是最后一题）
            if (questionIndex < questions.length - 1) {
                // 添加一个短暂的延迟，让用户看到选择效果
                setTimeout(() => {
                    this.nextQuestion();
                }, 300);
            } else {
                // 最后一题，显示提示
                this.showToast('答案已保存');
            }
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
