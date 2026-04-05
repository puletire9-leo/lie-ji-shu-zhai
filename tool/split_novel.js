const fs = require('fs');
const path = require('path');

function findFile(dir, pattern) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
            const res = findFile(fullPath, pattern);
            if (res) return res;
        } else if (file.includes(pattern) && stat.size > 10 * 1024 * 1024) {
            return fullPath;
        }
    }
    return null;
}

function splitNovel(sourceFile, outputDir) {
    if (!fs.existsSync(sourceFile)) {
        console.error(`错误: 找不到文件 ${sourceFile}`);
        process.exit(1);
    }

    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    const content = fs.readFileSync(sourceFile, 'utf8');
    const chapterRegex = /第[一二三四五六七八九十百千万0-9]+[章节].*\n/g;

    let match;
    let chapters = [];
    let lastIndex = 0;

    while ((match = chapterRegex.exec(content)) !== null) {
        if (lastIndex !== 0) {
            chapters[chapters.length - 1].content = content.substring(lastIndex, match.index).trim();
        }
        chapters.push({ title: match[0].trim(), content: '' });
        lastIndex = match.index + match[0].length;
    }

    if (chapters.length > 0) {
        chapters[chapters.length - 1].content = content.substring(lastIndex).trim();
    }

    chapters.forEach((ch, i) => {
        const fileName = `${String(i + 1).padStart(3, '0')}_${ch.title.replace(/[\\/:*?"<>|]/g, '_')}.md`;
        fs.writeFileSync(path.join(outputDir, fileName), `# ${ch.title}\n\n${ch.content}`);
    });

    console.log(`成功拆分 ${chapters.length} 个章节！输出目录: ${outputDir}`);
}

if (require.main === module) {
    const args = process.argv.slice(2);
    if (args.length < 2) {
        console.log('用法: node split_novel.js <源文件路径> <输出目录>');
        console.log('示例: node split_novel.js "D:\\novel\\book.txt" "D:\\output\\chapters"');
        process.exit(1);
    }
    splitNovel(args[0], args[1]);
}

module.exports = { splitNovel, findFile };
