# Bangla Boxing Stadium | AI Co-Builder

อ่าน [Project Brief.md](Project%20Brief.md) และ [Design system.md](Design%20system.md) ก่อนเริ่มงานในโปรเจกต์ คำสั่งล่าสุดของผู้ใช้มีผลเหนือรายละเอียดในเอกสารเหล่านี้ หากมีการเปลี่ยนขอบเขต ให้แจ้งส่วนที่ได้รับผลและปรับเอกสารที่เกี่ยวข้อง

## ขอบเขตปัจจุบัน

- ใช้หน้า Home เป็นต้นแบบด้านภาพและการใช้งานสำหรับหน้าอื่น และใช้ Master Plan กำหนดเนื้อหาของแต่ละหน้า
- เป้าหมายการพัฒนาครั้งแรกคือ Frontend Draft ภาษาอังกฤษสำหรับให้ลูกค้ารีวิวหน้าตาและทดลองเส้นทางจอง
- ให้ความสำคัญกับ Home → Quick Booking → Fight Detail → Checkout Preview และ Fight Schedule → Fight Detail พร้อม Header, Footer, Blog, About และ Contact ตามบรีฟ
- เก็บ WordPress, WPGraphQL, การล็อกอิน, การชำระเงินจริง, อีเมลยืนยัน, การออก e-ticket และการเผยแพร่บนโดเมน UAT ไว้ตามขอบเขตเฟสที่ผู้ใช้สั่ง

## วิธีทำงานในโค้ด

1. สำรวจโครงสร้างและคำสั่งของโปรเจกต์ก่อนแก้ไข ใช้คอมโพเนนต์และรูปแบบเดิมเมื่อมีอยู่
2. ใช้ Next.js, React และ Tailwind CSS ตามบรีฟ แยก UI ที่ใช้ซ้ำ เช่น Header, Footer, Fight Card, Calendar และตัวเลือกตั๋วไว้ใน `components/`
3. รวมข้อมูลตัวอย่างรอบชกและตั๋วไว้ในแหล่งเดียว ให้ Hero, Quick Booking, Schedule, Fight Detail และ Checkout อ้างอิงข้อมูลชุดเดียวกัน ใช้ ID หรือ slug ที่ระบุรอบได้ชัดเจน
4. คงวันที่ ประเภทตั๋ว และจำนวนผู้ชมเมื่อเปลี่ยนหน้า คำนวณยอดรวมจากราคาต่อคนและจำนวนตั๋ว ใช้ `Asia/Bangkok` สำหรับการแสดงวันแข่งขันและการตัดสินว่ารอบผ่านไปแล้ว
5. ใช้คำศัพท์ ปุ่ม และโทนภาพตามเอกสารออกแบบ ให้ผู้ใช้มองเห็นข้อมูลราคาและการกระทำหลักบนมือถือได้ง่าย
6. ใช้เนื้อหาและสื่อของ Bangla Boxing Stadium ที่ยืนยันได้ ตัวอย่าง Patong Boxing Stadium ใช้ประกอบการออกแบบ UX ข้อมูลสมมติ เช่น ราคา โปสเตอร์ รีวิว หรือช่องทางติดต่อ ให้ระบุสถานะกำกับใน Draft
7. เก็บรายการข้อมูลและสื่อที่ต้องขอจากลูกค้าไว้กับงานที่ได้รับผล ถ้าข้อมูลยังขาด ให้ทำส่วนที่เดินต่อได้ด้วยตัวอย่างที่แก้แทนได้

## ก่อนส่งงานให้ทีมรีวิว

- ทดลองเส้นทางจองจาก Home และ Fight Schedule ตรวจว่าลิงก์เปิดรอบถูกต้อง ค่าในฟอร์มคงอยู่ และยอดรวมตรงกัน
- ลองเปลี่ยนเดือน เลือกวันมีรอบ ตรวจวันไม่มีรอบและสถานะไม่มีโปสเตอร์ รวมถึงเปิดหน้า Fight Detail โดยตรง
- ตรวจ Header, Footer, เมนูมือถือ, FAQ, focus ของคีย์บอร์ด, ภาพสำรองของ Hero และการจัดวางบนมือถือกับเดสก์ท็อป
- รันคำสั่ง lint, typecheck หรือ build ที่โปรเจกต์กำหนดตามส่วนที่แก้ไข
- ส่งต่อพร้อมสรุปหน้าที่รีวิวได้ วิธีทดลองเส้นทางจอง ข้อมูลตัวอย่าง สิ่งที่ตรวจแล้ว และข้อมูลหรือการตัดสินใจที่ยังต้องยืนยัน

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
