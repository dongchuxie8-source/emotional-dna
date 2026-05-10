// DNA生成算法
const DNAGenerator = {
    // 从问卷答案生成DNA参数
    generateParameters(answers) {
        const params = {
          // 基础参数
            length: 50,
        radius: 3,
            frequency: 10,
            amplitude: 1.5,
         twist: 1.0,
          segments: 300,
            
            // 颜色参数
          baseHue: 180,
            saturation: 70,
        lightness: 60,
            
         // 效果参数
         particleDensity: 1.0,
            glowIntensity: 1.0,
            animationSpeed: 1.0,
            gradientType: 'stable'
        };
        
        // 问题1: 性格 -> 颜色主色调
        if (answers[1] !== undefined) {
            const option = Questionnaire.questions[0].options[answers[1]];
            params.baseHue = option.color;
        }
        
     // 问题2: 表达方式 -> 强度/振幅
        if (answers[2] !== undefined) {
            const option = Questionnaire.questions[1].options[answers[2]];
            params.amplitude = option.intensity * 1.5;
        }
        
        // 问题3: 处理风格 -> 扭曲度
        if (answers[3] !== undefined) {
       const option = Questionnaire.questions[2].options[answers[3]];
            params.twist = option.twist;
        }
        
     // 问题4: 品质 -> 振幅增强
        if (answers[4] !== undefined) {
            const option = Questionnaire.questions[3].options[answers[4]];
         params.amplitude *= option.amplitude;
        }
        
        // 问题5: 亲密程度 -> 半径
        if (answers[5] !== undefined) {
            params.radius = 1 + (answers[5] / 10) * 4; // 1-5
        }
        
      // 问题6: 沟通频率 -> 动画速度
        if (answers[6] !== undefined) {
          const option = Questionnaire.questions[5].options[answers[6]];
          params.animationSpeed = option.speed;
      }
        
        // 问题7: 回忆类型 -> 粒子密度
        if (answers[7] !== undefined) {
            const option = Questionnaire.questions[6].options[answers[7]];
          params.particleDensity = option.particle;
        }
        
        // 问题8: 感激 -> 光晕强度
        if (answers[8] !== undefined) {
            const option = Questionnaire.questions[7].options[answers[8]];
            params.glowIntensity = option.glow;
        }
        
        // 问题9: 相处年数 -> 螺旋长度
        if (answers[9] !== undefined) {
          params.length = 30 + (answers[9] / 60) * 70; // 30-100
        }
        
     // 问题10: 重要时刻 -> 分段数
        if (answers[10] !== undefined) {
            params.segments = 200 + answers[10] * 20; // 200-600
        }
        
      // 问题11: 未来期望 -> 影响光晕
        if (answers[11] !== undefined) {
            const option = Questionnaire.questions[10].options[answers[11]];
            params.glowIntensity *= option.future;
        }
        
        // 问题12: 关系趋势 -> 渐变类型
        if (answers[12] !== undefined) {
            const option = Questionnaire.questions[11].options[answers[12]];
            params.gradientType = option.gradient;
        }
      
        return params;
    },
    
    // 生成DNA螺旋点
    generateHelixPoints(params) {
        const points1 = [];
        const points2 = [];
        const connections = [];
        
     for (let i = 0; i < params.segments; i++) {
            const t = (i / params.segments) * params.length;
            const angle = (t / params.length) * params.frequency * Math.PI * 2;
          
            // 添加扭曲效果
            const twistFactor = Math.sin(t * 0.1) * params.twist;
            const radiusVariation = params.radius * (1 + Math.sin(t * 0.3) * 0.2);
          
            // 第一条链
            const x1 = radiusVariation * Math.cos(angle + twistFactor);
        const y1 = t;
            const z1 = radiusVariation * Math.sin(angle + twistFactor);
            points1.push(new THREE.Vector3(x1, y1, z1));
        
            // 第二条链（相位差180度）
            const x2 = radiusVariation * Math.cos(angle + Math.PI + twistFactor);
            const y2 = t;
         const z2 = radiusVariation * Math.sin(angle + Math.PI + twistFactor);
            points2.push(new THREE.Vector3(x2, y2, z2));
            
          // 每隔一定距离添加连接
            if (i % 10 === 0) {
              connections.push({ p1: points1[i], p2: points2[i] });
        }
        }
        
    return { points1, points2, connections };
    },
    
    // 生成颜色方案
    generateColorScheme(params) {
        const { baseHue, saturation, lightness, gradientType } = params;
        
        const colors = {
            primary: `hsl(${baseHue}, ${saturation}%, ${lightness}%)`,
            secondary: `hsl(${(baseHue + 180) % 360}, ${saturation}%, ${lightness}%)`,
            accent: `hsl(${(baseHue + 60) % 360}, ${saturation + 10}%, ${lightness + 10}%)`,
        };
        
     // 根据渐变类型生成颜色数组
      colors.gradient = this.generateGradient(baseHue, saturation, lightness, gradientType, params.segments);
        
        return colors;
    },
    
    // 生成渐变色数组
    generateGradient(baseHue, saturation, lightness, type, segments) {
        const gradient = [];
        
        for (let i = 0; i < segments; i++) {
     const t = i / segments;
            let hue, sat, light;
            
            switch (type) {
                case 'ascending':
            // 越来越亮
                    hue = baseHue;
                    sat = saturation;
                    light = lightness + t * 20;
                  break;
                    
             case 'stable':
          // 稳定色调
        hue = baseHue;
                    sat = saturation;
             light = lightness;
            break;
            
         case 'complex':
           // 复杂变化
                    hue = (baseHue + t * 60) % 360;
            sat = saturation + Math.sin(t * Math.PI * 4) * 10;
                    light = lightness + Math.cos(t * Math.PI * 3) * 10;
                break;
                 
              case 'growing':
                    // 成长渐变
              hue = (baseHue + t * 120) % 360;
                sat = saturation + t * 15;
              light = lightness;
                  break;
           
              default:
                 hue = baseHue;
                  sat = saturation;
                  light = lightness;
          }
            
        gradient.push(new THREE.Color(`hsl(${hue}, ${sat}%, ${light}%)`));
        }
        
        return gradient;
    },
    
    // 生成粒子位置
    generateParticles(helixPoints, params) {
        const positions = [];
        const colors = [];
        const particleCount = Math.floor(params.particleDensity * 2000);
        
        for (let i = 0; i < particleCount; i++) {
         // 在DNA周围随机分布
            const pointIndex = Math.floor(Math.random() * helixPoints.points1.length);
            const basePoint = Math.random() > 0.5 ? 
                helixPoints.points1[pointIndex] : 
             helixPoints.points2[pointIndex];
          
            // 添加随机偏移
            const offset = new THREE.Vector3(
                (Math.random() - 0.5) * 15,
           (Math.random() - 0.5) * 10,
             (Math.random() - 0.5) * 15
            );
         
            const position = basePoint.clone().add(offset);
            positions.push(position.x, position.y, position.z);
            
            // 颜色随机变化
            const t = pointIndex / helixPoints.points1.length;
            const hue = (params.baseHue + t * 60) % 360;
       const color = new THREE.Color(`hsl(${hue}, ${params.saturation}%, ${params.lightness}%)`);
            colors.push(color.r, color.g, color.b);
        }
      
      return { positions, colors };
    },
    
    // 生成解读文本
    generateExplanation(params, answers) {
        const explanations = [];
        
        // 颜色解读
        const colorNames = {
            0: '热情的红色',
            60: '温暖的黄色',
            180: '宁静的青色',
          240: '深邃的蓝色'
        };
        explanations.push({
       title: '🎨 情感色彩',
            content: `你的情感基因图谱以${colorNames[params.baseHue] || '独特的色调'}为主色调，这代表了母亲性格中最突出的特质。螺旋的渐变方式反映了你们关系随时间的变化轨迹。`
        });
      
        // 结构解读
        explanations.push({
            title: '🧬 基因结构',
            content: `DNA螺旋的长度为${params.length.toFixed(1)}单位，象征着你们${answers[9]}年的相处时光。螺旋的${params.segments}个节点代表了那些珍贵的重要时刻，每一个转折都承载着独特的记忆。`
        });
      
        // 振幅解读
        explanations.push({
          title: '💫 情感强度',
            content: `螺旋的振幅为${params.amplitude.toFixed(2)}，这反映了母亲表达爱的方式和她最突出的品质。更大的振幅代表更强烈、更直接的情感表达。`
      });
        
        // 粒子解读
        explanations.push({
            title: '✨ 记忆粒子',
            content: `环绕DNA的${Math.floor(params.particleDensity * 2000)}个粒子代表了你们共同的回忆碎片。它们漂浮在情感基因周围，形成了独特的记忆星云。`
        });
        
      // 光晕解读
        explanations.push({
          title: '🌟 感恩光晕',
        content: `DNA散发的光晕强度为${params.glowIntensity.toFixed(2)}，这是你对母亲感激之情的视觉化呈现。更强的光晕代表更深的感恩和对未来的美好期望。`
        });
        
        // 动态解读
        explanations.push({
            title: '⟳ 时间流动',
            content: `螺旋的旋转速度为${params.animationSpeed.toFixed(2)}，象征着你们的沟通频率和情感交流的节奏。这个永恒的旋转代表着爱的延续和传承。`
        });
        
        return explanations;
    }
};
