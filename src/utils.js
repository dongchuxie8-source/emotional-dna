// 工具函数
const Utils = {
    // 页面切换
    showPage(pageId) {
        // 隐藏所有页面
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        
        // 显示目标页面
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
        }
    },
    
    // 延迟执行
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    },
    
    // 生成随机ID
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },
    
    // 格式化日期
    formatDate(date) {
      const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    },
    
    // 下载文件
    downloadFile(blob, filename) {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    },
    
    // 显示加载文本动画
    animateLoadingText(elementId, texts, interval = 1500) {
        let index = 0;
        const element = document.getElementById(elementId);
        
        const intervalId = setInterval(() => {
         if (element) {
                element.textContent = texts[index];
                index = (index + 1) % texts.length;
            }
        }, interval);
        
        return intervalId;
    },
    
    // 停止加载文本动画
    stopLoadingAnimation(intervalId) {
        if (intervalId) {
            clearInterval(intervalId);
        }
    },
    
    // 平滑滚动到元素
    smoothScrollTo(element) {
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    },
    
    // 检测移动设备
    isMobile() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    },
    
    // 复制到剪贴板
    async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (err) {
            console.error('复制失败:', err);
            return false;
        }
    },
    
    // 显示提示消息
    showToast(message, duration = 3000) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        toast.style.cssText = `
      position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(102, 126, 234, 0.9);
            color: white;
         padding: 15px 30px;
            border-radius: 50px;
         font-size: 1rem;
            z-index: 10000;
            animation: slideDown 0.3s ease-out;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        `;
     
        document.body.appendChild(toast);
        
        setTimeout(() => {
       toast.style.animation = 'slideUp 0.3s ease-out';
            setTimeout(() => {
          document.body.removeChild(toast);
            }, 300);
        }, duration);
    }
};

// 添加CSS动画
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
          opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
    
    @keyframes slideUp {
        from {
      opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        to {
          opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
    }
`;
document.head.appendChild(style);
