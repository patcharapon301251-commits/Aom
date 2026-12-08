const express = require('express');
const http = require('http');
const { WebSocketServer } = require('ws');
const { WebcastPushConnection } = require('tiktok-live-connector');
const cfg = require('./config');

const username = (process.argv[2] || process.env.TIKTOK_USERNAME || cfg.username).replace('@', '');
const app = express();
app.get('/', (req, res) => res.sendFile(__dirname + '/index.html'));
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

function broadcast(msg) {
  const data = JSON.stringify(msg);
  wss.clients.forEach(c => c.readyState === 1 && c.send(data));
}

function connect() {
  const live = new WebcastPushConnection(username);

  live.connect()
    .then(s => console.log(`เชื่อมต่อไลฟ์ของ @${username} แล้ว (room ${s.roomId})`))
    .catch(err => {
      console.error('เชื่อมต่อไม่ได้ (ต้องกำลังไลฟ์อยู่):', err.message || err);
      setTimeout(connect, 10000);
    });

  live.on('disconnected', () => { console.log('หลุดการเชื่อมต่อ ลองใหม่...'); setTimeout(connect, 5000); });

  live.on('gift', d => {
    // ของขวัญแบบกดรัวจะส่งหลาย event ให้รอตอนจบ streak แล้วค่อยนับ
    if (d.giftType === 1 && !d.repeatEnd) return;
    const times = d.repeatCount || 1;
    const name = (d.giftName || '').toLowerCase();
    const rule = cfg.gifts[name];
    const who = d.nickname || d.uniqueId;
    if (!rule) return console.log(`[gift ไม่รู้จัก] "${d.giftName}" จาก ${who} x${times}`);
    console.log(`[gift] ${who}: ${d.giftName} x${times}`);

    if (rule.type === 'seeds') broadcast({ type: 'seeds', n: rule.n * times, who, label: rule.label });
    else broadcast({ type: rule.type, ms: Math.min(rule.ms * times, cfg.maxStackMs), who, label: rule.label });
  });

  live.on('like', d => {
    const n = Math.min(d.likeCount || 1, cfg.likeMaxPerEvent);
    broadcast({ type: 'seeds', n, who: d.nickname || d.uniqueId, label: `กดใจ ×${n}`, quiet: true });
  });

  live.on('chat', d => {
    const text = (d.comment || '').toLowerCase();
    const who = d.nickname || d.uniqueId;
    for (const side of ['up', 'down']) {
      if (cfg.teamKeywords[side].some(k => text.includes(k))) {
        return broadcast({ type: 'team', side, n: 1, who });
      }
    }
  });
}

server.listen(process.env.PORT || cfg.port, '0.0.0.0', () => {
  const ips = Object.values(require('os').networkInterfaces()).flat()
    .filter(i => i.family === 'IPv4' && !i.internal).map(i => i.address);
  console.log(`เปิดเกมในคอมที่ http://localhost:${process.env.PORT || cfg.port}`);
  ips.forEach(ip => console.log(`เปิดบน iPad (ต้องอยู่ Wi-Fi เดียวกัน): http://${ip}:${process.env.PORT || cfg.port}`));
  connect();
});
