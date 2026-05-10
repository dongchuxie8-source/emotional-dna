@echo off
chcp 65001 >nul
echo ═════════════════════
echo 情感基因图谱 - 快速启动
echo ════════════════════════
echo.
echo 选择启动方式：
echo.
echo 1. 打开正式版 (index.html)
echo 2. 打开调试版 (index-debug.html) - 显示详细日志
echo 3. 打开简化版 (index-simple.html) - 推荐！更稳定
echo 4. 打开最小测试版 (minimal-test.html)
echo 5. 启动本地服务器 (推荐用于正式使用)
echo 6. 退出
echo.
set /p choice=请输入选项 (1-6): 

if "%choice%"=="1" (
    echo 正在打开正式版...
    start index.html
) else if "%choice%"=="2" (
    echo 正在打开调试版...
    start index-debug.html
) else if "%choice%"=="3" (
    echo 正在打开简化版（推荐）...
    echo 此版本不依赖OrbitControls，更稳定
    start index-simple.html
) else if "%choice%"=="4" (
    echo 正在打开最小测试版...
    start minimal-test.html
) else if "%choice%"=="5" (
    echo 正在启动本地服务器...
    echo 服务器将在 http://localhost:8000 运行
    echo 按 Ctrl+C 停止服务器
    echo.
    echo 推荐访问：http://localhost:8000/index-simple.html
    echo.
    python -m http.server 8000
) else if "%choice%"=="6" (
    echo 再见！
    exit
) else (
    echo 无效选项，请重新运行脚本
    pause
)
