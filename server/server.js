// 副业集后端：零依赖 Node 服务。数据存同目录 data.json（共享广场索引 {token: payload}）
const http = require('http');
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, 'data.json');
let db = {};
try { db = JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch (e) { db = {}; }
function save(){ fs.writeFile(FILE, JSON.stringify(db), ()=>{}); }
const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
  if (req.url === '/api/health') { res.writeHead(200, {'Content-Type':'application/json'}); return res.end(JSON.stringify({ok:true})); }
  if (req.url === '/api/index' && req.method === 'GET') {
    res.writeHead(200, {'Content-Type':'application/json'}); return res.end(JSON.stringify(db));
  }
  if (req.url === '/api/index' && req.method === 'POST') {
    let body = '';
    req.on('data', c => { body += c; if (body.length > 512*1024) req.destroy(); });
    req.on('end', () => {
      try {
        const { token, payload } = JSON.parse(body || '{}');
        if (!token || !payload) throw new Error('bad request');
        db[token] = payload; save();
        res.writeHead(200, {'Content-Type':'application/json'}); res.end(JSON.stringify({ok:true}));
      } catch (e) { res.writeHead(400, {'Content-Type':'application/json'}); res.end(JSON.stringify({ok:false})); }
    });
    return;
  }
  res.writeHead(404); res.end('not found');
});
server.listen(process.env.PORT || 3000, () => console.log('fuyeji api listening'));
