# 情感基因图谱 - Emotional DNA Visualizer

<div align="center">

![Version](https://img.shields.io/badge/version-1.1-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Three.js](https://img.shields.io/badge/Three.js-r150-orange.svg)
![Status](https://img.shields.io/badge/status-stable-success.svg)
**将你与母亲的关系、记忆、情感转化为独特的"情感DNA"可视化艺术作品**

[在线演示](#) | [快速开始](#-快速开始) | [文档](docs/) | [问题反馈](https://github.com/dongchuxie8-source/emotional-dna/issues)

</div>

---

## 🎯 项目简介

情感基因图谱是一个创新的母亲节礼物项目，通过12维情感问卷和独特的算法，将你与母亲之间的情感关系转化为精美的3D DNA双螺旋可视化艺术作品。每个人生成的图谱都是独一无二的，就像每一份母爱都是无可替代的。

### ✨ 核心特性

- 🧬 **12维情感问卷** - 从性格、情感连接、时间维度全面捕捉你与母亲的关系
- 🎨 **独特算法生成** - 每个回答都映射到DNA的不同视觉参数（颜色、形状、频率）
- 🌟 **3D可视化** - 使用Three.js渲染精美的DNA双螺旋结构
- ✨ **粒子系统** - 2000+记忆粒子环绕DNA漂浮，形成独特的情感星云
- 🎮 **交互体验** - 自由旋转、缩放、探索你的情感基因图谱
- 📥 **高清导出** - 可导出2倍分辨率的PNG图片，适合打印装裱
- 📖 **智能解读** - 6个维度的详细情感分析和解读

---

## 🚀 快速开始

### 方式一：简化版（推荐）⭐

最稳定的方式，不依赖OrbitControls：

```bash
# 1. 克隆项目
git clone https://github.com/dongchuxie8-source/emotional-dna.git

# 2. 进入目录
cd emotional-dna

# 3. 直接打开简化版
# 双击 index-simple.html
```

### 方式二：本地服务器

如果需要完整功能，推荐使用本地服务器：

```bash
# 使用Python
python -m http.server 8000

# 或使用Node.js
npx http-server

# 或使用启动脚本（Windows）
启动.bat
```

然后访问 `http://localhost:8000/index-simple.html`

### 方式三：在线使用

访问在线演示（如果已部署）：[https://your-demo-url.com](#)

---

## 📖 使用流程

1. **欢迎页** - 了解项目概念，点击"开始创建"
2. **问卷页** - 回答12个关于母亲的问题（约2-3分钟）
3. **生成页** - 系统分析数据并生成DNA结构（约3秒）
4. **展示页** - 查看你的3D情感基因图谱
   - 🔄 自动旋转：切换DNA自动旋转
   - ✨ 粒子效果：显示/隐藏记忆粒子
   - 🏠 重置视角：恢复默认相机位置
   - 📥 导出图片：保存高清PNG图片
   - 📖 查看解读：了解图谱各部分的含义
5. **解读页** - 详细解释你的情感基因图谱

---

## 🎨 参数映射说明

| 问题维度 | DNA参数 | 视觉效果 |
|---------|---------|---------|
| 性格特质 | 颜色主色调 | 红/黄/青/蓝 |
| 表达方式 | 振幅强度 | 螺旋粗细 |
| 处理风格 | 扭曲度 | 螺旋扭曲 |
| 突出品质 | 振幅增强 | 波动幅度 |
| 亲密程度 | 螺旋半径 | 1-5单位 |
| 沟通频率 | 动画速度 | 旋转快慢 |
| 回忆类型 | 粒子密度 | 粒子数量 |
| 感激之情 | 光晕强度 | 发光效果 |
| 相处年数 | 螺旋长度 | 30-100单位 |
| 重要时刻 | 分段数 | 200-600节点 |
| 未来期望 | 光晕增强 | 整体亮度 |
| 关系趋势 | 渐变类型 | 颜色变化 |

---

## 🛠️ 技术栈

- **前端框架** - 原生JavaScript（无框架依赖）
- **3D渲染** - Three.js r150
- **样式** - 原生CSS3（渐变、动画、玻璃态）
- **算法**
  - DNA螺旋：参数方程 + 扭曲效果
  - 颜色生成：HSL色彩空间
  - 粒子系统：随机分布 + 浮动动画

---

## 📁 项目结构

```
emotional-dna/
├── index.html              # 主页面（完整版）
├── index-simple.html       # 简化版（推荐）⭐
├── index-debug.html     # 调试版（带日志）
├── 启动.bat                # Windows启动脚本
├── 快速开始.txt            # 快速入门指南
├── README.md               # 项目说明
├── USAGE.md                # 详细使用指南
├── LICENSE               # 开源协议
├── .gitignore              # Git忽略文件
├── styles/
│   └── main.css            # 全局样式
├── src/
│   ├── main.js         # 应用主逻辑
│   ├── questionnaire.js    # 问卷系统
│   ├── dna-generator.js    # DNA生成算法
│   ├── visualizer.js       # Three.js可视化
│   ├── exporter.js         # 导出功能
│   └── utils.js        # 工具函数
└── docs/
    ├── 修复总结报告.md      # 修复记录
    ├── 功能实现对比.md      # 功能分析
    ├── 测试指南.md       # 测试清单
    ├── 生成失败-快速修复.md # 问题解决
    └── 问题排查指南.md      # 故障排除
```

---

## 🎁 使用场景

1. **母亲节礼物** - 打印装裱后送给母亲
2. **生日礼物** - 独特的艺术作品
3. **纪念品** - 记录特殊时刻的情感状态
4. **社交分享** - 分享你的情感基因图谱
5. **心理探索** - 通过可视化了解自己的情感

---

## 💡 创新点

1. **情感量化** - 将抽象情感转化为可测量的参数
2. **科学隐喻** - DNA作为"情感基因"的完美比喻
3. **独特性** - 每个人的图谱完全不同，无法复制
4. **艺术价值** - 可作为真正的艺术品收藏
5. **互动体验** - 不只是静态图片，而是可探索的3D空间

---

## 🔧 浏览器兼容性

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

**需要支持：**
- WebGL
- ES6+
- CSS3 动画

---

## 📚 文档

- [快速开始](快速开始.txt) - 快速入门指南
- [使用指南](USAGE.md) - 详细使用说明
- [功能对比](docs/功能实现对比.md) - 与方案的对比分析
- [测试指南](docs/测试指南.md) - 完整的测试清单
- [问题解决](docs/生成失败-快速修复.md) - 常见问题解决方案
- [故障排除](docs/问题排查指南.md) - 详细的故障排除指南

---

## 🐛 问题反馈

如果遇到问题：

1. 查看 [生成失败-快速修复.md](docs/生成失败-快速修复.md)
2. 使用 `index-debug.html` 查看详细日志
3. 在 [Issues](https://github.com/dongchuxie8-source/emotional-dna/issues) 中提交问题

---

## 🤝 贡献

欢迎贡献代码、报告问题或提出建议！

1. Fork 本项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

---

## 📄 开源协议

本项目采用 MIT 协议 - 查看 [LICENSE](LICENSE) 文件了解详情

---

## 💝 致谢

献给所有伟大的母亲们。

**用科技表达爱，用艺术传递情感。**

每个人的情感基因图谱都是独一无二的，就像每一份母爱都是无可替代的。

---

## 📊 项目状态

- **版本**: v1.1
- **状态**: ✅ 稳定版本
- **最后更新**: 2026-05-10
- **核心功能**: 100% 完成
- **文档完整性**: 完善

---

## 🌟 Star History

如果这个项目对你有帮助，请给它一个 ⭐️

---

<div align="center">

Made with ❤️ for all mothers

[返回顶部](#情感基因图谱---emotional-dna-visualizer)

</div>
