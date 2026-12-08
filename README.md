# เกมแมวกินปลา (รันออนไลน์ ใช้ iPad อย่างเดียว)

ไฟล์ทั้ง 4: index.html, server.js, config.js, package.json

1. สมัคร github.com (ฟรี) > New repository > ตั้งชื่อ cat-fish > Create
2. กด "uploading an existing file" แล้วเลือกทั้ง 4 ไฟล์จากแอป Files > Commit changes
3. สมัคร render.com ด้วยบัญชี GitHub > New > Web Service > เลือก repo cat-fish
   - Build Command: npm install
   - Start Command: npm start
   - Instance Type: Free
   - Environment: เพิ่ม TIKTOK_USERNAME = ไอดี TikTok ของคุณ (ไม่ต้องมี @)
4. รอ Deploy เสร็จ จะได้ลิงก์ https://ชื่อ.onrender.com
5. เปิดไลฟ์ใน TikTok ก่อน แล้วเปิดลิงก์ใน Safari เติม /?clean ท้ายลิงก์
6. สลับกลับ TikTok เพื่อแชร์หน้าจอ หรือใช้โหมดแชร์หน้าจอของแอปไลฟ์

ถ้าเชื่อมต่อไม่ได้ ดู Logs ใน Render (จะมีข้อความ "เชื่อมต่อไม่ได้" พร้อมสาเหตุ)
ชื่อของขวัญและตัวเลขแก้ได้ใน config.js (แก้บน GitHub ได้เลย Render จะ deploy ใหม่เอง)
