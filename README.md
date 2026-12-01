# Smart Air Controller — Angular Prototype

## Scope for this phase

Frontend only, built with Angular and styled with Tailwind CSS. There is no server, API, database, MQTT connection, or ESP32 connection in this phase. The interface uses mock data so the screens and interactions can be reviewed first.

ต้นแบบเว็บแอป Angular สำหรับระบบควบคุมเครื่องปรับอากาศและติดตามคุณภาพอากาศของคณะวิทยาการสารสนเทศ

## เริ่มใช้งาน

ต้องมี Node.js รุ่นที่รองรับ Angular 22 และ npm ติดตั้งอยู่ จากนั้นเปิด Terminal ในโฟลเดอร์นี้แล้วรัน (ติดตั้ง Angular และ Tailwind dependencies):

```bash
npm install
npm start
```

## หน้าจอในต้นแบบ

- ภาพรวมคุณภาพอากาศ พร้อมตัวกรองช่วงเวลาและกราฟ
- รายการห้องที่ค้นหาและเลือกได้ พร้อมสถานะห้องและอุปกรณ์
- หน้าควบคุมแอร์: เปิด/ปิด, ตั้งอุณหภูมิ, ความเร็วพัดลม และโหมด Classroom / Office / Bedroom
- หน้าตั้งค่าโหมดและเกณฑ์แจ้งเตือน
- หน้ารายการอุปกรณ์, ผู้ใช้และสิทธิ์, ประวัติระบบ และโปรไฟล์
- สลับมุมมองผู้ใช้ทั่วไปกับผู้ดูแลระบบ

ข้อมูลเซนเซอร์ ห้อง ผู้ใช้ และประวัติในต้นแบบเป็นข้อมูลจำลองใน `src/app/app.component.ts` การกดควบคุมจะแสดงสถานะจำลองเท่านั้น ยังไม่ได้เชื่อมกับ Node.js, MySQL, MQTT หรืออุปกรณ์ ESP32 จริง

## ข้อกำหนดที่ดึงจากเอกสารโครงงาน

เอกสารระบุการตรวจวัด CO₂, อุณหภูมิ, ความชื้น, PM2.5 และ TVOCs; ควบคุมอุณหภูมิ/พัดลม/เปิดปิดแอร์; 3 โหมดตามบริบท; ประวัติย้อนหลัง; การจัดการห้อง อุปกรณ์ ผู้ใช้ และสิทธิ์; รวมถึงแสดงสถานะห้องด้วยสีและคำอธิบาย

รายละเอียด API, schema ฐานข้อมูล, เกณฑ์คุณภาพอากาศ และสิทธิ์ระดับห้องยังควรกำหนดให้ตรงกับ backend/อุปกรณ์จริงก่อนนำ prototype ไปเชื่อมต่อ

Preview แบบไฟล์เดี่ยวใช้ Tailwind Play CDN สำหรับดูต้นแบบ; ตัวแอป Angular ใช้ Tailwind ผ่าน PostCSS สำหรับ build จริง.
