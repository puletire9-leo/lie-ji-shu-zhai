#!/usr/bin/env python3
"""
列迹书斋 - 快速启动脚本
用法: python start.py [dev|build|electron|docker]
"""

import os
import sys
import subprocess
import shutil

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(SCRIPT_DIR)

def run_cmd(cmd, cwd=PROJECT_DIR, shell=True):
    print(f"\n>>> {' '.join(cmd) if isinstance(cmd, list) else cmd}")
    result = subprocess.run(cmd, cwd=cwd, shell=shell)
    return result.returncode

def check_node():
    if shutil.which("node"):
        return True
    tool_node = os.path.join(SCRIPT_DIR, "node", "node.exe")
    if os.path.exists(tool_node):
        os.environ["PATH"] = os.path.join(SCRIPT_DIR, "node") + os.pathsep + os.environ.get("PATH", "")
        return True
    return False

def dev():
    if not check_node():
        print("错误: 未找到 Node.js")
        sys.exit(1)
    run_cmd(["npm", "run", "dev"])

def electron():
    if not check_node():
        print("错误: 未找到 Node.js")
        sys.exit(1)
    run_cmd(["npm", "run", "electron:dev"])

def electron_build():
    if not check_node():
        print("错误: 未找到 Node.js")
        sys.exit(1)
    run_cmd(["npm", "run", "electron:build"])

def docker():
    if not shutil.which("docker"):
        print("错误: 未找到 Docker")
        sys.exit(1)
    run_cmd(["docker", "compose", "up", "-d", "--build"])

def main():
    if len(sys.argv) < 2:
        print(__doc__)
        print("可用命令:")
        print("  python start.py dev       - 启动开发服务器")
        print("  python start.py electron - 启动 Electron 开发")
        print("  python start.py build    - 构建 Electron 应用")
        print("  python start.py docker   - Docker 部署")
        sys.exit(1)

    cmd = sys.argv[1].lower()
    
    commands = {
        "dev": dev,
        "electron": electron,
        "build": electron_build,
        "docker": docker,
    }
    
    if cmd not in commands:
        print(f"未知命令: {cmd}")
        sys.exit(1)
    
    commands[cmd]()

if __name__ == "__main__":
    main()
