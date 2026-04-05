// 最简单的检查 - 直接在浏览器 Console 中运行

console.log('=== 检查存储数据 ===');
const workId = localStorage.getItem('author-active-work-id') || 'work-default';
console.log('1. 作品 ID:', workId);

const nodesKey = `author-settings-nodes-${workId}`;
const nodes = JSON.parse(localStorage.getItem(nodesKey) || '[]');
console.log('2. 节点总数:', nodes.length);

const items = nodes.filter(n => n.type === 'item');
console.log('3. 设定项:', items.length);

const SUPPORTED = ['character', 'location', 'world', 'object', 'plot', 'rules'];
const supported = items.filter(n => SUPPORTED.includes(n.category));
console.log('4. 支持的节点:', supported.length);

if (supported.length > 0) {
    console.log('5. 前 10 个节点:', supported.slice(0, 10).map(n => `${n.name}(${n.category})`));
} else {
    console.log('5. ⚠️ 没有支持的节点');
}

console.log('\n=== 如果上面有数据，说明存储正常 ===');
console.log('请在关系画布页面按 F12 查看是否有错误');
