// 简单的英语学习小游戏：显示表情（或小图）让小学生选择正确的英文单词
Page({
  data: {
    pool: [],
    questionEmoji: '',
    options: [],
    correctIndex: 0,
    score: 0,
    asked: 0,
    total: 10,
    feedback: '',
    disabled: false
  },

  onLoad() {
    this.startGame();
  },

  startGame() {
    const words = [
      { word: 'apple', emoji: '🍎' },
      { word: 'banana', emoji: '🍌' },
      { word: 'cat', emoji: '🐱' },
      { word: 'dog', emoji: '🐶' },
      { word: 'bird', emoji: '🐦' },
      { word: 'car', emoji: '🚗' },
      { word: 'sun', emoji: '☀️' },
      { word: 'moon', emoji: '🌙' },
      { word: 'fish', emoji: '🐟' },
      { word: 'book', emoji: '📚' },
      { word: 'milk', emoji: '🥛' },
      { word: 'tree', emoji: '🌳' }
    ];

    this.setData({
      pool: this.shuffle(words),
      score: 0,
      asked: 0,
      total: 10
    }, () => {
      this.nextQuestion();
    });
  },

  nextQuestion() {
    const { pool, asked, total } = this.data;
    if (asked >= total) {
      this.setData({ feedback: `游戏结束！得分 ${this.data.score} / ${total}`, disabled: true });
      return;
    }

    const current = pool[asked % pool.length];
    const options = this.makeOptions(current.word);
    const correctIndex = options.indexOf(current.word);

    this.setData({
      questionEmoji: current.emoji,
      options,
      correctIndex,
      feedback: '',
      disabled: false,
      asked: asked + 1
    });
  },

  makeOptions(correctWord) {
    const others = this.data.pool.map(p => p.word).filter(w => w !== correctWord);
    const picks = this.shuffle(others).slice(0, 3);
    const opts = picks.concat([correctWord]);
    return this.shuffle(opts);
  },

  checkAnswer(e) {
    if (this.data.disabled) return;
    const idx = parseInt(e.currentTarget.dataset.index, 10);
    const chosen = this.data.options[idx];
    const correct = this.data.options[this.data.correctIndex];
    let { score } = this.data;
    let feedback = '';
    if (chosen === correct) {
      score += 1;
      feedback = '回答正确 👍';
    } else {
      feedback = `错误，正确答案是：${correct}`;
    }

    this.setData({ score, feedback, disabled: true });

    setTimeout(() => {
      this.nextQuestion();
    }, 900);
  },

  restart() {
    this.startGame();
  },

  shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
});
