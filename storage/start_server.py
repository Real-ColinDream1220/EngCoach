#!/usr/bin/env python3
"""
仓库库存管理系统启动脚本
启动后端Flask服务器并自动打开前端页面
"""

import os
import sys
import webbrowser
import subprocess
import time
from pathlib import Path

def main():
    # 获取项目根目录
    project_root = Path(__file__).parent
    backend_dir = project_root / "backend"
    frontend_file = project_root / "frontend" / "public" / "index.html"
    
    print("🚀 启动仓库库存管理系统...")
    
    # 检查前端文件是否存在
    if not frontend_file.exists():
        print(f"❌ 前端文件不存在: {frontend_file}")
        return
    
    # 切换到后端目录
    os.chdir(backend_dir)
    
    # 启动Flask服务器
    print("📡 启动后端服务器 (Flask)...")
    try:
        # 使用subprocess启动Flask服务器
        server_process = subprocess.Popen([
            sys.executable, "main.py"
        ], stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        
        # 等待服务器启动
        print("⏳ 等待服务器启动...")
        time.sleep(3)
        
        # 检查服务器是否启动成功
        if server_process.poll() is None:
            print("✅ 后端服务器启动成功!")
            print("🌐 服务器地址: http://127.0.0.1:5000")
            
            # 打开前端页面
            frontend_url = f"file://{frontend_file.absolute()}"
            print(f"🖥️  打开前端页面: {frontend_url}")
            webbrowser.open(frontend_url)
            
            print("\n📋 使用说明:")
            print("  - 前端页面已自动打开")
            print("  - 后端API地址: http://127.0.0.1:5000/api/products")
            print("  - 数据库文件: backend/storage.db")
            print("  - 按 Ctrl+C 停止服务器")
            
            # 等待用户中断
            try:
                server_process.wait()
            except KeyboardInterrupt:
                print("\n🛑 正在停止服务器...")
                server_process.terminate()
                server_process.wait()
                print("✅ 服务器已停止")
        else:
            stdout, stderr = server_process.communicate()
            print(f"❌ 服务器启动失败:")
            print(f"STDOUT: {stdout.decode()}")
            print(f"STDERR: {stderr.decode()}")
            
    except Exception as e:
        print(f"❌ 启动失败: {e}")
        print("\n💡 请确保已安装依赖:")
        print("   pip install -r requirements.txt")

if __name__ == "__main__":
    main()
