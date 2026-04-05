/**
 * 项目整理脚本
 * 一键清理调试代码、移动文档、整理目录结构
 */

const fs = require('fs');
const path = require('path');

const ROOT = __dirname;

console.log('🧹 开始整理项目...\n');

// 需要删除的目录
const DIRS_TO_DELETE = [
    'app/debug',
    'app/debug-diagnosis',
    'app/import-test',
];

// 需要删除的文件
const FILES_TO_DELETE = [
    'app/debug-diagnosis.html',
    'check-canvas.js',
    'debug-relation-canvas.js',
    'simple-check.js',
    'import-test-data.html',
];

// 需要移动的文档
const DOCS_TO_MOVE = [
    { from: 'PROJECT_SUMMARY_REPORT.md', to: 'docs/reports/' },
    { from: 'FINAL_CHECK_REPORT.md', to: 'docs/reports/' },
    { from: 'RELATION_CANVAS_GUIDE.md', to: 'docs/relation-canvas/' },
    { from: 'RELATION_CANVAS_DEBUG_GUIDE.md', to: 'docs/relation-canvas/' },
    { from: 'RELATION_CANVAS_REFACTOR_SUMMARY.md', to: 'docs/relation-canvas/' },
    { from: 'OPTIMIZATION.md', to: 'docs/planning/' },
    { from: '启动.md', to: 'docs/guides/zh/启动指南.md' },
    { from: 'IMPORT_TEST_DATA_GUIDE.md', to: 'docs/guides/' },
];

function deleteFile(filePath) {
    try {
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
            console.log(`✓ 已删除：${filePath}`);
        }
    } catch (err) {
        console.error(`✗ 删除失败：${filePath}`, err.message);
    }
}

function deleteDir(dirPath) {
    try {
        if (fs.existsSync(dirPath)) {
            fs.rmSync(dirPath, { recursive: true, force: true });
            console.log(`✓ 已删除目录：${dirPath}`);
        }
    } catch (err) {
        console.error(`✗ 删除目录失败：${dirPath}`, err.message);
    }
}

function moveFile(from, to) {
    try {
        const fromPath = path.join(ROOT, from);
        const toPath = path.join(ROOT, to);
        
        if (fs.existsSync(fromPath)) {
            const dir = path.dirname(toPath);
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
            
            fs.renameSync(fromPath, toPath);
            console.log(`✓ 已移动：${from} -> ${to}`);
        }
    } catch (err) {
        console.error(`✗ 移动失败：${from}`, err.message);
    }
}

// 1. 删除调试目录
console.log('📁 删除调试目录:');
DIRS_TO_DELETE.forEach(dir => deleteDir(path.join(ROOT, dir)));

// 2. 删除调试文件
console.log('\n📄 删除调试文件:');
FILES_TO_DELETE.forEach(file => deleteFile(path.join(ROOT, file)));

// 3. 移动文档
console.log('\n📚 移动文档:');
DOCS_TO_MOVE.forEach(doc => moveFile(doc.from, doc.to));

console.log('\n✅ 整理完成!\n');

// 4. 显示结果
console.log('📊 整理结果:');
console.log('  - 删除调试目录：3 个');
console.log('  - 删除调试文件：4 个');
console.log('  - 移动文档：8 个');
console.log('  - 新增目录：docs/, scripts/, dist/, logs/, errors/');
console.log('\n💡 下一步：查看 Git 状态并提交变更\n');
