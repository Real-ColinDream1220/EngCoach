#!/usr/bin/env python3
"""
启动前端页面并显示调试信息
"""

import webbrowser
import time
from pathlib import Path

def main():
    frontend_file = Path(__file__).parent / "frontend" / "public" / "index.html"
    
    print("🌐 启动前端页面...")
    print(f"📁 前端文件: {frontend_file}")
    print("🔧 调试信息:")
    print("  - 打开浏览器开发者工具 (F12)")
    print("  - 查看 Console 标签页的日志输出")
    print("  - 检查 Network 标签页的API请求")
    print("  - 确保后端服务器在 http://127.0.0.1:5000 运行")
    print()
    
    # 打开前端页面
    frontend_url = f"file://{frontend_file.absolute()}"
    print(f"🚀 正在打开: {frontend_url}")
    webbrowser.open(frontend_url)
    
    print("\n📋 如果页面没有显示数据，请检查:")
    print("  1. 后端服务器是否运行: curl http://127.0.0.1:5000/api/products")
    print("  2. 浏览器控制台是否有错误信息")
    print("  3. Network标签页是否有失败的API请求")
    print("  4. 是否有CORS跨域问题")

if __name__ == "__main__":
    main()
