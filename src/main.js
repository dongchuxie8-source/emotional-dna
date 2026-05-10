// 主应用逻辑
const app = {
    currentParams: null,
    currentAnswers: null,
    loadingAnimationId: null,
    explanations: null,
    
    // 初始化应用
    init() {
        console.log('情感基因图谱应用已启动');
        
        // 检查Three.js是否加载
        if (typeof THREE === 'undefined') {
            console.error('Three.js未加载');
            Utils.showToast('加载失败，请刷新页面重试');
            return;
        }
        
      // 显示欢迎页
        Utils.showPage('welcome-page');
    },
    
    // 开始问卷
    startQuestionnaire() {
        Questionnaire.reset();
        Utils.showPage('questionnaire-page');
        Questionnaire.renderQuestion();
    },
    
    // 选择选项
    selectOption(index) {
        Questionnaire.saveAnswer(index);
      
        // 添加选中效果
        document.querySelectorAll('.option').forEach((opt, i) => {
            if (i === index) {
              opt.classList.add('selected');
            } else {
              opt.classList.remove('selected');
            }
        });
    },
    
    // 更新滑块值
    updateSlider(value) {
        Questionnaire.saveAnswer(parseInt(value));
        const sliderValue = document.getElementById('slider-value');
        if (sliderValue) {
            sliderValue.textContent = value;
        }
    },
    
    // 下一题
    nextQuestion() {
        if (!Questionnaire.isCurrentAnswered()) {
            Utils.showToast('请先回答当前问题');
       return;
        }
        
        const isComplete = Questionnaire.next();
      
        if (isComplete) {
            this.generateDNA();
        }
    },
    
    // 上一题
    previousQuestion() {
        Questionnaire.previous();
    },
    
    // 生成DNA
    async generateDNA() {
        // 显示生成页
        Utils.showPage('generating-page');
        
        // 启动加载文本动画
        const loadingTexts = [
        '构建情感基因序列...',
            '分析情感数据...',
            '生成DNA螺旋结构...',
            '渲染3D可视化...',
            '添加记忆粒子...',
         '优化视觉效果...'
        ];
        this.loadingAnimationId = Utils.animateLoadingText('generating-text', loadingTexts, 1000);
        
        // 获取答案
        this.currentAnswers = Questionnaire.getAnswers();
        console.log('问卷答案:', this.currentAnswers);
        
     // 等待一下让用户看到加载动画
        await Utils.delay(2000);
     
        try {
            // 检查Three.js
            if (typeof THREE === 'undefined') {
                throw new Error('Three.js未加载，请刷新页面重试');
            }
            console.log('Three.js版本:', THREE.REVISION);
         
            // 生成参数
          console.log('开始生成参数...');
            this.currentParams = DNAGenerator.generateParameters(this.currentAnswers);
            console.log('生成的参数:', this.currentParams);
            
            // 生成螺旋点
            console.log('开始生成螺旋点...');
            const helixPoints = DNAGenerator.generateHelixPoints(this.currentParams);
          console.log('螺旋点数量:', helixPoints.points1.length);
         
            // 生成颜色方案
            console.log('开始生成颜色方案...');
         const colors = DNAGenerator.generateColorScheme(this.currentParams);
            console.log('颜色方案:', colors);
            
            // 生成粒子
            console.log('开始生成粒子...');
            const particleData = DNAGenerator.generateParticles(helixPoints, this.currentParams);
        console.log('粒子数量:', particleData.positions.length / 3);
          
       // 生成解读
            console.log('开始生成解读...');
            this.explanations = DNAGenerator.generateExplanation(this.currentParams, this.currentAnswers);
            console.log('解读项数:', this.explanations.length);
         
            // 停止加载动画
            Utils.stopLoadingAnimation(this.loadingAnimationId);
            
            // 显示展示页
            console.log('切换到展示页...');
            Utils.showPage('display-page');
         
          // 等待DOM更新
          await Utils.delay(100);
          
         // 初始化可视化
            console.log('开始初始化可视化...');
            Visualizer.init(this.currentParams);
            console.log('初始化完成，开始创建DNA...');
       
            Visualizer.createDNA(helixPoints, colors);
            console.log('DNA创建完成，开始创建粒子...');
            
            Visualizer.createParticles(particleData);
            console.log('粒子创建完成，开始动画...');
            
            Visualizer.animate();
            console.log('动画启动完成！');
            
            Utils.showToast('你的情感基因图谱已生成！');
            
        } catch (error) {
            console.error('生成失败 - 详细错误:', error);
            console.error('错误堆栈:', error.stack);
            Utils.stopLoadingAnimation(this.loadingAnimationId);
            
            // 显示详细错误信息
            let errorMsg = '生成失败：' + error.message;
            if (error.message.includes('THREE')) {
        errorMsg += '\n\n请尝试：\n1. 刷新页面\n2. 使用本地服务器\n3. 检查网络连接';
            }
            
            alert(errorMsg);
            Utils.showToast('生成失败，请查看控制台');
            this.startQuestionnaire();
        }
    },
    
    // 切换自动旋转
    toggleAutoRotate() {
        const isRotating = Visualizer.toggleAutoRotate();
        const icon = document.getElementById('rotate-icon');
        if (icon) {
            icon.style.opacity = isRotating ? '1' : '0.5';
        }
    },
    
    // 切换粒子效果
    toggleParticles() {
        const isVisible = Visualizer.toggleParticles();
        const icon = document.getElementById('particle-icon');
        if (icon) {
            icon.style.opacity = isVisible ? '1' : '0.5';
        }
    },
    
    // 重置相机
    resetCamera() {
        Visualizer.resetCamera();
        Utils.showToast('视角已重置');
    },
    
    // 导出图片
    exportImage() {
        if (Visualizer.renderer && Visualizer.scene && Visualizer.camera) {
        const filename = `emotional-dna-${Utils.formatDate(new Date())}.png`;
            Exporter.exportImage(Visualizer.renderer, Visualizer.scene, Visualizer.camera, filename, 2);
     } else {
            Utils.showToast('导出失败，请重试');
        }
    },
    
    // 导出动画帧序列
    exportAnimationFrames() {
        if (Visualizer.renderer && Visualizer.scene && Visualizer.camera) {
            Exporter.exportAnimationFrames(Visualizer.renderer, Visualizer.scene, Visualizer.camera, 60, 1);
        } else {
            Utils.showToast('导出失败，请重试');
        }
    },
    
    // 导出旋转动画
    exportAnimation() {
        if (Visualizer.renderer && Visualizer.scene && Visualizer.camera) {
            Exporter.exportRotationAnimation(Visualizer.renderer, Visualizer.scene, Visualizer.camera);
        } else {
            Utils.showToast('导出失败，请重试');
        }
    },
    
    // 显示解读
    showExplanation() {
     if (!this.explanations) {
            Utils.showToast('解读数据不可用');
            return;
        }
        
        // 生成解读内容
        const container = document.getElementById('explanation-content');
        let html = '';
        
      this.explanations.forEach(item => {
            html += `
                <div class="explanation-item">
                    <h3>${item.title}</h3>
                    <p>${item.content}</p>
                </div>
            `;
        });
        
        // 添加额外信息
        html += `
       <div class="explanation-item">
          <h3>💝 特别说明</h3>
             <p>这个情感基因图谱是根据你的回答生成的独一无二的艺术作品。每个参数都精心映射了你与母亲之间的情感维度，形成了这个专属的视觉呈现。你可以将其导出为高清图片，打印装裱后作为特别的礼物送给母亲。</p>
         </div>
        `;
        
        container.innerHTML = html;
        
        // 显示解读页
        Utils.showPage('explanation-page');
    },
    
    // 返回展示页
    backToDisplay() {
        Utils.showPage('display-page');
    },
    
    // 重新开始
    restart() {
        // 清理可视化
        Visualizer.dispose();
        
        // 重置数据
        this.currentParams = null;
        this.currentAnswers = null;
     this.explanations = null;
      
        // 返回欢迎页
        Utils.showPage('welcome-page');
        
        Utils.showToast('已重置，可以重新创建');
    }
};

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', () => {
    app.init();
});

// 页面卸载前清理
window.addEventListener('beforeunload', () => {
    if (Visualizer) {
        Visualizer.dispose();
    }
});
