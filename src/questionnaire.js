// 问卷系统
const Questionnaire = {
    questions: [
        // 性格特质 (4题)
        {
            id: 1,
            category: 'personality',
         title: '母亲的性格最接近哪一种？',
            subtitle: '选择最符合的描述',
        type: 'single',
            options: [
                { text: '温柔体贴', value: 0, color: 180 },
           { text: '坚强独立', value: 1, color: 0 },
                { text: '活泼开朗', value: 2, color: 60 },
          { text: '沉稳睿智', value: 3, color: 240 }
            ]
      },
        {
            id: 2,
            category: 'expression',
            title: '她表达爱的主要方式是？',
        subtitle: '最常见的表达方式',
         type: 'single',
            options: [
              { text: '温暖的话语', value: 0, intensity: 0.8 },
              { text: '实际的行动', value: 1, intensity: 1.0 },
                { text: '陪伴与倾听', value: 2, intensity: 0.6 },
          { text: '物质的关怀', value: 3, intensity: 0.7 }
            ]
        },
        {
            id: 3,
            category: 'style',
            title: '面对问题时，她的处理风格是？',
            subtitle: '选择最贴切的描述',
          type: 'single',
            options: [
            { text: '理性分析', value: 0, twist: 0.5 },
                { text: '感性共情', value: 1, twist: 1.5 },
            { text: '果断决策', value: 2, twist: 0.8 },
                { text: '温和协调', value: 3, twist: 1.2 }
            ]
        },
        {
            id: 4,
            category: 'quality',
            title: '她最突出的品质是？',
            subtitle: '你最欣赏的特质',
            type: 'single',
          options: [
             { text: '无限的耐心', value: 0, amplitude: 1.2 },
                { text: '深邃的智慧', value: 1, amplitude: 1.8 },
             { text: '坚韧的勇气', value: 2, amplitude: 2.0 },
                { text: '纯粹的善良', value: 3, amplitude: 1.5 }
            ]
        },
        
        // 情感连接 (4题)
        {
            id: 5,
            category: 'intimacy',
            title: '你们的亲密程度如何？',
            subtitle: '1-10分，10分最亲密',
            type: 'slider',
        min: 1,
            max: 10,
            default: 7,
            mapping: 'radius'
        },
      {
            id: 6,
            category: 'frequency',
            title: '你们的沟通频率是？',
            subtitle: '日常交流的频繁程度',
          type: 'single',
            options: [
                { text: '每天都聊', value: 0, speed: 1.5 },
                { text: '每周几次', value: 1, speed: 1.0 },
          { text: '每月几次', value: 2, speed: 0.6 },
                { text: '偶尔联系', value: 3, speed: 0.3 }
            ]
        },
        {
          id: 7,
            category: 'memory',
          title: '最难忘的共同回忆类型？',
            subtitle: '选择印象最深的',
            type: 'single',
       options: [
                { text: '一起旅行', value: 0, particle: 1.5 },
                { text: '日常陪伴', value: 1, particle: 1.0 },
                { text: '节日庆祝', value: 2, particle: 1.3 },
                { text: '共度难关', value: 3, particle: 1.8 }
            ]
        },
        {
            id: 8,
            category: 'gratitude',
          title: '你最感激她的是？',
            subtitle: '最想说谢谢的方面',
            type: 'single',
            options: [
                { text: '辛苦养育', value: 0, glow: 1.0 },
            { text: '无条件支持', value: 1, glow: 1.5 },
                { text: '深刻理解', value: 2, glow: 1.3 },
              { text: '榜样力量', value: 3, glow: 1.2 }
            ]
        },
        
        // 时间维度 (4题)
        {
            id: 9,
            category: 'years',
            title: '你们相处了多少年？',
            subtitle: '从你出生到现在',
            type: 'slider',
        min: 1,
          max: 60,
        default: 25,
            mapping: 'length'
        },
        {
            id: 10,
          category: 'moments',
      title: '重要时刻有多少？',
            subtitle: '那些难忘的瞬间',
            type: 'slider',
            min: 1,
       max: 20,
            default: 10,
            mapping: 'segments'
        },
        {
            id: 11,
            category: 'future',
            title: '对未来最大的期望是？',
            subtitle: '你最希望的是',
         type: 'single',
            options: [
                { text: '更多陪伴时光', value: 0, future: 1.2 },
                { text: '她身体健康', value: 1, future: 1.5 },
           { text: '她快乐幸福', value: 2, future: 1.3 },
                { text: '实现她的梦想', value: 3, future: 1.0 }
            ]
        },
        {
            id: 12,
            category: 'trend',
            title: '你们的关系变化趋势？',
            subtitle: '随着时间的推移',
            type: 'single',
          options: [
                { text: '越来越亲密', value: 0, gradient: 'ascending' },
                { text: '一直很稳定', value: 1, gradient: 'stable' },
              { text: '更加复杂深刻', value: 2, gradient: 'complex' },
           { text: '共同成长', value: 3, gradient: 'growing' }
            ]
        }
    ],
    
    currentIndex: 0,
    answers: {},
    
    // 获取当前问题
    getCurrentQuestion() {
        return this.questions[this.currentIndex];
    },
    
    // 渲染问题
    renderQuestion() {
        const question = this.getCurrentQuestion();
        const container = document.getElementById('question-container');
     
        let html = `
          <div class="question-title">问题 ${this.currentIndex + 1}/12</div>
            <h2 class="question-subtitle">${question.title}</h2>
            <p style="color: #a0aec0; margin-bottom: 20px;">${question.subtitle}</p>
        `;
        
        if (question.type === 'single') {
            html += '<div class="options">';
          question.options.forEach((option, index) => {
             const selected = this.answers[question.id] === index ? 'selected' : '';
           html += `
                <div class="option ${selected}" onclick="app.selectOption(${index})">
             ${option.text}
             </div>
              `;
            });
            html += '</div>';
        } else if (question.type === 'slider') {
          const value = this.answers[question.id] || question.default;
            html += `
                <div class="slider-container">
                    <input type="range" 
                  class="slider" 
            min="${question.min}" 
                   max="${question.max}" 
                       value="${value}"
                           oninput="app.updateSlider(this.value)">
                <div class="slider-value" id="slider-value">${value}</div>
          </div>
            `;
        }
        
        container.innerHTML = html;
        
        // 更新进度条
        const progress = ((this.currentIndex + 1) / this.questions.length) * 100;
        document.getElementById('progress-fill').style.width = progress + '%';
        
        // 更新按钮状态
        document.getElementById('prev-btn').disabled = this.currentIndex === 0;
        document.getElementById('next-btn').textContent = 
            this.currentIndex === this.questions.length - 1 ? '生成图谱' : '下一题';
    },
    
    // 保存答案
    saveAnswer(value) {
        const question = this.getCurrentQuestion();
        this.answers[question.id] = value;
    },
    
    // 下一题
    next() {
        if (this.currentIndex < this.questions.length - 1) {
          this.currentIndex++;
            this.renderQuestion();
            return false;
        }
        return true; // 完成问卷
    },
    
    // 上一题
    previous() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.renderQuestion();
        }
    },
    
    // 重置问卷
    reset() {
        this.currentIndex = 0;
      this.answers = {};
    },
    
    // 获取所有答案
    getAnswers() {
        return this.answers;
    },
    
    // 检查当前问题是否已回答
    isCurrentAnswered() {
        const question = this.getCurrentQuestion();
        return this.answers.hasOwnProperty(question.id);
    }
};
