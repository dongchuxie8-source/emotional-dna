// 导出功能
const Exporter = {
    // 导出高清图片
    exportImage(renderer, scene, camera, filename = 'emotional-dna.png', quality = 2) {
        try {
            // 保存当前尺寸
          const originalSize = new THREE.Vector2();
            renderer.getSize(originalSize);
            
          // 临时提高分辨率
            const width = originalSize.x * quality;
            const height = originalSize.y * quality;
            
            renderer.setSize(width, height);
       camera.aspect = width / height;
            camera.updateProjectionMatrix();
            
        // 渲染高清图
            renderer.render(scene, camera);
            
            // 转换为Blob
            renderer.domElement.toBlob((blob) => {
                if (blob) {
                    Utils.downloadFile(blob, filename);
                    Utils.showToast('图片导出成功！');
                } else {
         Utils.showToast('图片导出失败，请重试');
             }
                
                // 恢复原始尺寸
            renderer.setSize(originalSize.x, originalSize.y);
                camera.aspect = originalSize.x / originalSize.y;
                camera.updateProjectionMatrix();
            }, 'image/png', 1.0);
            
        } catch (error) {
            console.error('导出失败:', error);
       Utils.showToast('导出失败，请重试');
        }
  },
    
    // 导出数据（JSON格式）
    exportData(answers, params) {
        const data = {
            timestamp: new Date().toISOString(),
            answers: answers,
            parameters: params,
          version: '1.0.0'
        };
        
        const json = JSON.stringify(data, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const filename = `emotional-dna-data-${Utils.formatDate(new Date())}.json`;
        
        Utils.downloadFile(blob, filename);
        Utils.showToast('数据导出成功！');
    },
    
    // 生成分享文本
    generateShareText(params) {
        return `我创建了专属的情感基因图谱！
        
🧬 情感长度: ${params.length.toFixed(1)}单位
💫 情感强度: ${params.amplitude.toFixed(2)}
✨ 记忆粒子: ${Math.floor(params.particleDensity * 2000)}个
🌟 感恩光晕: ${params.glowIntensity.toFixed(2)}

每个人的情感基因图谱都是独一无二的，快来创建你的吧！`;
    },
    
    // 复制分享文本
    async copyShareText(params) {
        const text = this.generateShareText(params);
        const success = await Utils.copyToClipboard(text);
        
        if (success) {
            Utils.showToast('分享文本已复制到剪贴板！');
        } else {
            Utils.showToast('复制失败，请手动复制');
        }
    },
    
    // 导出动画帧序列
    async exportAnimationFrames(renderer, scene, camera, frameCount = 60, quality = 1) {
        try {
            Utils.showToast('开始录制动画...');
            
            const frames = [];
            const originalAutoRotate = Visualizer.controls.autoRotate;
            const originalSpeed = Visualizer.controls.autoRotateSpeed;
       
        // 设置动画参数
            Visualizer.controls.autoRotate = true;
            Visualizer.controls.autoRotateSpeed = 2;
            
            // 保存当前尺寸
        const originalSize = new THREE.Vector2();
            renderer.getSize(originalSize);
            
            // 设置录制分辨率
            const width = originalSize.x * quality;
            const height = originalSize.y * quality;
            renderer.setSize(width, height);
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
         
            // 捕获帧
            for (let i = 0; i < frameCount; i++) {
            // 更新场景
            Visualizer.controls.update();
                if (Visualizer.dnaGroup) {
                    Visualizer.dnaGroup.rotation.y += (Math.PI * 2) / frameCount;
                }
             
                // 渲染当前帧
             renderer.render(scene, camera);
              
                // 捕获帧数据
                const dataURL = renderer.domElement.toDataURL('image/png');
                frames.push(dataURL);
           
             // 显示进度
                if (i % 10 === 0) {
                    console.log(`录制进度: ${Math.round((i / frameCount) * 100)}%`);
                }
            
                await Utils.delay(16); // 约60fps
            }
            
            // 恢复原始设置
            renderer.setSize(originalSize.x, originalSize.y);
            camera.aspect = originalSize.x / originalSize.y;
            camera.updateProjectionMatrix();
          Visualizer.controls.autoRotate = originalAutoRotate;
            Visualizer.controls.autoRotateSpeed = originalSpeed;
            
            // 下载所有帧
            Utils.showToast(`录制完成！正在下载${frameCount}帧...`);
            this.downloadFrames(frames);
            
    } catch (error) {
            console.error('动画导出失败:', error);
            Utils.showToast('动画导出失败，请重试');
        }
    },
    
    // 下载帧序列
    downloadFrames(frames) {
    frames.forEach((dataURL, index) => {
            const link = document.createElement('a');
            link.href = dataURL;
            link.download = `emotional-dna-frame-${String(index).padStart(4, '0')}.png`;
            link.click();
        });
        
        Utils.showToast('帧序列下载完成！可使用视频编辑软件合成');
    },
    
    // 导出单圈旋转动画（简化版）
    async exportRotationAnimation(renderer, scene, camera) {
        Utils.showToast('准备导出旋转动画...');
        
        // 提示用户使用屏幕录制
        const message = `
动画导出提示：

由于浏览器限制，建议使用以下方式录制动画：

1. Windows: Win+G 打开Xbox Game Bar录屏
2. Mac: Cmd+Shift+5 打开屏幕录制
3. 使用浏览器扩展如"Screen Recorder"

或者点击"导出帧序列"按钮导出图片序列，
然后使用视频编辑软件（如FFmpeg）合成视频：
ffmpeg -framerate 30 -i frame-%04d.png -c:v libx264 output.mp4
        `;
     
        alert(message);
    }
};
