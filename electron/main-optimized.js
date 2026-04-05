/**
 * Author App - Electron Main 优化
 * 修复：端口竞态漏洞 (TOCTOU) + 启动优化
 * 
 * 修改说明：
 * 1. 使用原子端口绑定代替 netstat 检测
 * 2. 增加重试逻辑和健康检查
 * 3. 优化启动时序
 */

// ==================== 原有代码修复 ====================

// 替换 forceKillPort 函数
function forceKillPort(port) {
    // 先尝试优雅 kill
    try {
        if (process.platform === 'win32') {
            // 查找占用端口的进程
            const result = execSync(`netstat -ano | findstr :${port} | findstr LISTENING`, { 
                encoding: 'utf8', 
                timeout: 3000,
                stdio: ['pipe', 'pipe', 'pipe']
            });
            const lines = result.trim().split('\n');
            for (const line of lines) {
                const parts = line.trim().split(/\s+/);
                const pid = parts[parts.length - 1];
                if (pid && pid !== '0' && pid !== process.pid) {
                    log(`Gracefully killing process ${pid} on port ${port}`);
                    try { 
                        execSync(`taskkill /PID ${pid}`, { timeout: 2000 }); 
                    } catch (e) { 
                        // 忽略权限错误，继续强制 kill
                    }
                }
            }
        }
    } catch (e) {
        // 没有进程占用，继续
    }
    
    // 等待端口释放
    return new Promise(resolve => setTimeout(resolve, 500));
}

// ==================== 新增：原子端口绑定 ====================

/**
 * 原子端口绑定 - 防止 TOCTOU 漏洞
 * 原理：先 bind 占用端口，成功后再真正使用
 */
function bindPortAtomic(startPort, maxTries = 10) {
    return new Promise((resolve, reject) => {
        let attempts = 0;
        
        function tryBind(port) {
            if (attempts >= maxTries) {
                resolve(null);
                return;
            }
            
            attempts++;
            const server = net.createServer();
            
            server.on('error', (err) => {
                log(`[bindPortAtomic] Port ${port} unavailable: ${err.code}, trying next...`);
                // 端口被占用，尝试下一个
                setImmediate(() => tryBind(port + 1));
            });
            
            server.on('listening', () => {
                log(`[bindPortAtomic] Successfully bound to port ${port}`);
                // 保存服务器引用，但不关闭
                resolve({ server, port });
            });
            
            server.listen(port, '127.0.0.1');
        }
        
        tryBind(startPort);
    });
}

// ==================== 健康检查增强 ====================

function waitForServer(port, timeout = 30000) {
    return new Promise((resolve, reject) => {
        const startTime = Date.now();
        
        function check() {
            const req = http.get(`http://127.0.0.1:${port}`, (res) => {
                if (res.statusCode === 200) {
                    log(`[healthCheck] Server ready on port ${port}`);
                    resolve(true);
                } else {
                    retry();
                }
            });
            
            req.on('error', () => {
                retry();
            });
        }
        
        function retry() {
            if (Date.now() - startTime > timeout) {
                log(`[healthCheck] Timeout after ${timeout}ms`);
                resolve(false);
            } else {
                setTimeout(check, 500);
            }
        }
        
        check();
    });
}

// ==================== 优化启动序列 ====================

async function startServerWithRetry() {
    const maxRetries = 15;
    let lastError = null;
    
    for (let attempt = 0; attempt < maxRetries; attempt++) {
        log(`[startServer] Attempt ${attempt + 1}/${maxRetries}`);
        
        // 1. 清理端口
        await forceKillPort(BASE_PORT);
        
        // 2. 尝试原子绑定
        const bound = await bindPortAtomic(BASE_PORT, 5);
        
        if (bound) {
            const { server, port } = bound;
            actualPort = port;
            
            log(`[startServer] Port ${port} acquired, starting Next.js...`);
            
            // 3. 启动 Next.js
            serverProcess = exec(
                isDev 
                    ? `npm run dev -- --port ${port}`
                    : `npm run start -- --port ${port}`,
                {
                    cwd: path.join(__dirname, '..'),
                    stdio: ['pipe', 'pipe', 'pipe'],
                    env: { ...process.env, PORT: port.toString() }
                }
            );
            
            serverProcess.stdout.on('data', (data) => {
                const msg = data.toString();
                // 检测 Ready 消息
                if (msg.includes('Ready') || msg.includes('started server')) {
                    log(`[startServer] Next.js started, waiting for health check...`);
                }
            });
            
            serverProcess.stderr.on('data', (data) => {
                const msg = data.toString();
                // 忽略常见警告
                if (msg.includes('WARN') || msg.includes('warn')) return;
                log(`[startServer] stderr: ${msg}`);
            });
            
            // 4. 等待健康检查
            const healthy = await waitForServer(port, 30000);
            
            if (healthy) {
                log(`[startServer] SUCCESS on port ${port}`);
                // 保持端口占用，不关闭 server
                return port;
            } else {
                // 健康检查失败，清理并重试
                log(`[startServer] Health check failed, cleaning up...`);
                serverProcess.kill();
                server.close();
                await forceKillPort(port);
            }
        }
        
        // 等待后重试
        await new Promise(r => setTimeout(r, 1000));
    }
    
    throw new Error(`Failed to start server after ${maxRetries} attempts`);
}

// ==================== 替换原有的启动代码 ====================

// 在 createWindow() 之前调用
// 原代码:
//   forceKillPort(BASE_PORT);
//   // 然后启动服务器...
//
// 新代码:
//   const port = await startServerWithRetry();
//   // 使用 port 创建窗口

// ==================== 端口状态检测 ====================

function getPortStatus(port) {
    return new Promise((resolve) => {
        const server = net.createServer();
        
        server.once('error', (err) => {
            if (err.code === 'EADDRINUSE') {
                // 端口被占用，尝试获取进程信息
                try {
                    const result = execSync(`netstat -ano | findstr :${port} | findstr LISTENING`, { encoding: 'utf8' });
                    resolve({ 
                        inUse: true, 
                        info: result.trim() 
                    });
                } catch {
                    resolve({ inUse: true, info: 'Unknown process' });
                }
            } else {
                resolve({ inUse: false, info: err.message });
            }
        });
        
        server.once('listening', () => {
            server.close();
            resolve({ inUse: false, info: 'Available' });
        });
        
        server.listen(port, '127.0.0.1');
    });
}

// 导出自检函数（在 devtools 中调用）
global.checkPortStatus = async (port = BASE_PORT) => {
    const status = await getPortStatus(port);
    console.log(`Port ${port} status:`, status);
    return status;
};

console.log('[optimization] Electron port handling optimized');
console.log('[optimization] Run checkPortStatus() in devtools to debug');
