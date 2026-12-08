// ปรับค่าตรงนี้ได้เลย
module.exports = {
  // ไอดี TikTok ที่กำลังไลฟ์ (ไม่ต้องใส่ @) หรือรันด้วย: node server.js ไอดี
  username: 'your_tiktok_username',
  port: 3000,

  // ชื่อของขวัญ (ตัวพิมพ์เล็ก ตรงกับที่ TikTok ส่งมา) -> ผลในเกม
  // เวลามีของขวัญที่ยังไม่ได้ตั้งค่า ใน console จะขึ้น "[gift ไม่รู้จัก]" พร้อมชื่อให้คัดลอกมาใส่
  gifts: {
    'rose':         { type: 'seeds', n: 100,  label: 'ส่งกุหลาบ 🌹' },
    'tiktok':       { type: 'seeds', n: -100, label: 'ส่งโน้ตเพลง 🎵' },
    'finger heart': { type: 'pause', ms: 5000, label: 'ส่งนิ้วหัวใจ 🫰' },
    'doughnut':     { type: 'fast',  ms: 5000, label: 'ส่งของขวัญ 😋' }
  },

  likeMaxPerEvent: 20,        // กันไลก์ถล่มทีเดียวเยอะเกินไป
  maxStackMs: 30000,          // เวลาหยุด/เร่งสะสมได้สูงสุดต่อครั้ง
  teamKeywords: { up: ['ปลา', 'fish'], down: ['แมว', 'cat', 'meow'] }
};
