# Bangla Boxing Stadium | Project Brief

เอกสารนี้เป็น Master Plan ของเว็บไซต์ Bangla Boxing Stadium ใช้คู่กับ [Design system.md](Design%20system.md) สำหรับงานออกแบบ และ [AGENTS.md](AGENTS.md) สำหรับการทำงานร่วมกับ AI

## เป้าหมายเว็บไซต์

- ภายใน 3 วินาทีแรก ผู้ใช้ควรเข้าใจว่า Bangla Boxing Stadium คือสนามมวยไทยในป่าตอง ภูเก็ต มีการแข่งขันสด และเปิดขายตั๋วเข้าชม
- ให้ผู้ใช้ดูรอบที่กำลังจะมาถึง เปรียบเทียบตั๋ว Ringside กับ Stadium และเริ่มจองได้ง่ายทั้งบนมือถือและเดสก์ท็อป
- ใช้ภาพและวิดีโอสนามจริง ประวัติสนาม ข้อมูลติดต่อ และรีวิวผู้ชมเพื่อสร้างความน่าเชื่อถือ
- เว็บไซต์ใช้ภาษาอังกฤษใน Draft แรก ภาษาที่จะเพิ่มและวิธีจัดการคำแปลให้ยืนยันก่อนพัฒนาระบบหลายภาษา

## ขอบเขต Draft แรก

**เป้าหมายส่งลูกค้า 7 พฤศจิกายน 2569** เป็น Frontend Draft สำหรับรีวิวหน้าตาและ UX ใช้ข้อมูลตัวอย่างที่ปรับได้จากจุดเดียวสำหรับรอบชก คู่ชก โปสเตอร์ ราคา ประเภทตั๋ว จำนวนตั๋ว และรีวิว ใช้ข้อมูลจริงจากเว็บไซต์ลูกค้าในส่วนที่ตรวจสอบได้

ให้คลิกสาธิตได้ตั้งแต่ Home หรือ Fight Schedule ไปยัง Fight Detail และ Checkout Preview โดยคงรอบชก ประเภทตั๋ว และจำนวนที่เลือกไว้เมื่อเปลี่ยนหน้า Cart แสดงสรุปรายการตัวอย่าง ส่วน Language Switcher แสดง English เป็นภาษาปัจจุบัน

Checkout Preview แสดงรอบชก ตั๋ว จำนวน และยอดรวม พร้อมป้ายกำกับว่าเป็นเดโม ขอบเขตนี้สิ้นสุดที่การรีวิว UX ระบบ WordPress, API, บัญชีผู้ใช้, สต็อกตั๋ว, การชำระเงิน, การออก e-ticket และประวัติการจองอยู่ในเฟสถัดไป

## Sitemap และเนื้อหา

ชื่อ route ด้านล่างเป็นข้อเสนอสำหรับ Draft ให้ตรวจสอบ URL ของบทความเดิมก่อนกำหนด route จริงเพื่อรักษาคุณค่าด้าน SEO

| หน้า | Route ที่เสนอ | หน้าที่ |
| --- | --- | --- |
| Home | `/` | รู้จักสนาม ดูคืนชกถัดไป และเริ่มจอง |
| Fight Schedule | `/fight-schedule` | ดูปฏิทินและเลือกรอบ |
| Fight Detail | `/fight-schedule/[slug]` | ดูโปสเตอร์ คู่ชก ราคา และเลือกตั๋ว |
| Checkout Preview | `/checkout` | ตรวจสรุปรายการจองตัวอย่าง |
| Blog | `/blog` และ `/blog/[slug]` | อ่านบทความเดิมและรองรับบทความใหม่ |
| Gallery | `/gallery` | ภาพและวิดีโอสนาม พร้อมหมวดหมู่ Lightbox และปุ่มจอง |
| About | `/about` | รู้จักประวัติและเอกลักษณ์ของสนาม |
| Contact & Location | `/contact` | ติดต่อสนาม ดูแผนที่และวิธีเดินทาง |

### Header และ Footer

- Header ใช้ร่วมกันทุกหน้า มี Logo, Home, Fight Schedule, Blog, Gallery, About, Contact Us, Language Switcher และ Cart
- Footer ใช้ร่วมกันทุกหน้า มี FAQ, Privacy Policy, Terms & Conditions, Cancellation / Refund Policy, Payment Information, ที่อยู่สนาม เบอร์โทร อีเมล และ WhatsApp เพิ่ม Booking Confirmation / Booking Lookup เมื่อมีระบบเรียกดูการจอง
- ลิงก์ Footer ชี้ไปยังส่วนเนื้อหาหรือหน้าที่เกี่ยวข้องตามข้อมูลที่มี ข้อมูลนโยบายหรือช่องทางติดต่อที่ยังไม่ได้รับการยืนยันให้แสดงสถานะใน Draft ตามจริง

### Home

1. **Hero** ใช้วิดีโอการแข่งขันเป็นพื้นหลังและหัวข้อ “BANGLA BOXING STADIUM” บอกให้ชัดว่ามีการแข่งขันมวยไทยสดและขายตั๋วเข้าชม แสดงคืนชกถัดไป วันที่ เวลา สถานที่ และราคาเริ่มต้นต่อคน ปุ่มหลัก “Book Your Fight Night” พาไป Quick Booking ปุ่มรอง “Fight Schedule” เปิดหน้าตารางแข่ง
2. **Quick Booking** กด Dropdown Fight date เพื่อเปิดปฏิทินรายเดือนขนาดย่อที่ใช้รูปแบบและข้อมูลเดียวกับหน้า Book Ticket ปฏิทินปิดและแสดงวันกับเวลาที่เลือกในช่อง เลือกตั๋ว Ringside หรือ Stadium และจำนวนผู้เข้าชม แสดงราคาต่อคนตามประเภทตั๋วที่เลือกและยอดรวมตามจำนวนผู้เข้าชม แสดงโปสเตอร์ตามวันที่เลือก และใช้ภาพจากสนามพร้อมข้อความ “Poster coming soon” เมื่อยังไม่มีโปสเตอร์ ปุ่ม “Continue to Booking” เปิดหน้า Book Ticket ในขั้นเลือกที่นั่งพร้อมค่าที่กรอกไว้
**Upcoming fight nights (เพิ่มตามรีวิว)** ต่อจาก Quick Booking แสดง 7 รอบถัดไปจากข้อมูลกลาง เป็น Card Carousel เลื่อนด้วยปุ่ม ลูกศรคีย์บอร์ด หรือสัมผัส ปุ่มเลื่อนวนกลับเมื่อถึงปลายรายการ แสดงวัน เวลา ราคา และสถานะโปสเตอร์ พร้อมลิงก์จองของรอบนั้น

3. **Bangla Boxing Stadium** แสดงภาพสไลด์ทางซ้ายบนเดสก์ท็อปและข้อความแนะนำสนามด้านขวา ใต้ส่วนนี้มีกล่องสถิติ 3 กล่องตามบรีฟ ได้แก่ “65 Expert”, “5,340 Fight” และ “20 Years” โดยให้ยืนยันตัวเลขก่อนเผยแพร่

   > Get ready for a night of heart-pounding Muay Thai action! Watch elite fighters go head-to-head in electrifying bouts, showcasing raw power, lightning speed, and unmatched skill — all in the authentic atmosphere of Bangla Boxing Stadium, right in the vibrant heart of Patong, Phuket.

4. **Why Bangla Boxing Stadium** ใช้การ์ด 4 ใบ ได้แก่ “Authentic Live Muay Thai Experience”, “Located in the Heart of Patong”, “Exciting Fight Nights” และ “Easy Online Ticket Booking”
5. **The Fight Night Experience** ใช้แกลเลอรีหรือวิดีโอไฮไลต์ให้เห็นบรรยากาศสนาม ผู้ชม และนักมวย พร้อมคำอธิบายสั้น ๆ ว่าผู้ชมจะได้สัมผัสอะไร
6. **Reviews & Testimonials** ใช้การ์ดเลื่อนได้และจัดรูปแบบให้รองรับ Google Reviews ในอนาคต ใช้ข้อความและรูปตัวอย่างที่มีป้าย “Sample review” ใน Draft จนกว่าจะมีรีวิวจริง
7. **FAQ** ใช้ Accordion สำหรับคำถามต่อไปนี้ คำตอบเรื่องเวลาเข้า การจองคืนนี้ e-ticket และการเปลี่ยนหรือยกเลิกตั๋วต้องอิงข้อมูลที่สนามยืนยัน
   - How do I book a Muay Thai ticket?
   - What is the difference between Ringside and Stadium?
   - What time should I arrive?
   - Can I book tickets for tonight?
   - Will I receive an e-ticket?
   - Can I cancel or change my booking?
   - How do I get to the stadium?
8. **Final Call to Action** ใช้หัวข้อ “Your Fight Night Starts Here” และปุ่ม “Book Tickets Now” พาไปเลือกรอบชก

### Fight Schedule
- แสดง Fight Poster, วันที่และเวลา, สถานที่ พร้อมปุ่ม Book Ticket
- เมื่อเลือก Item แล้วจะต้องลิ้งค์ไปสู่หน้า Book Ticket ที่เลือก วันเวลสนั้นโดยอัตโนมัติให้ User ไปสู่ Step ถัดไปได้เลย
- เฟส CMS ให้ทีม Content เพิ่มหรือแก้ไขรอบชกและ Fight Poster ได้จากหน้าแก้ไขรอบโดยตรง
- ตัวอย่าง : https://patongboxingstadiumticket.com/schedule


### Book Ticket
- แสดงปฏิทินรายเดือน โดยวันมีรอบชกให้มีวงกลมสีแดงเน้นวันนั้น วันไม่มีรอบไม่ต้องทำอะไร และวันที่ผ่านไปแล้วไม่สามารถย้อนดูได้ ใช้ TimeZone (`Asia/Bangkok`) สำหรับวันและเวลาแข่งขัน
- มีแผงทางด้านขวามือเพื่อแสเงว่าเรากำลังเลือก Fight ไหนอยู่
- วางส่วนเงื่อนไขของการจองต่อจากรายการแข่งขัน แยกสิ่งที่ตั๋วครอบคลุม การจัดที่นั่ง การเข้าชม การเปลี่ยนวัน การยกเลิกและคืนเงินตามข้อมูลของ Bangla Boxing Stadium
- Flow ในการ Checkout จะเป็นแบบในหน้านี้ https://patongboxingstadiumticket.com/tickets ซึ่งจะมี Phase ในการ Checkout ดังนี้
  - Date : แสดงหน้าปฏิทินให้เลือก
  - Tickets and guests เลือกที่นั่ง Ringside และ Stadium พร้อมจำนวนคน
  - Your contact details : เป็น Form ให้กรอกข้อมูลการจอง โดยจะมีข้อมูลที่ต้องกรอกดังนี้
    - Your Name (Full Name)
    - Phone Number ที่สามารถเลือก Country or code ได้ เช่น +66 และมีช่องที่ในเบอร์โทร
    - Email (your voucher is sent here)
  - Review Check and book สรุปข้อมูลการจองและ Contact มีปุ่ม Book เพื่อเข้า Payment gateway

### Blog

- ทำหน้ารวมและเทมเพลตบทความที่ทีม Content ใช้ซ้ำได้ เก็บบทความเดิมที่มีคุณค่าต่อ SEO พร้อมสำรวจ URL เดิมและ metadata ก่อนย้ายเนื้อหา หากต้องเปลี่ยน URL ให้ทำรายการ redirect สำหรับช่วงเผยแพร่
- ตัวอย่างหัวข้อใหม่ ได้แก่ “Muay Thai in Phuket”, “Guide to Watching Muay Thai” และ “How to Choose Your Seat”
- เมื่อเชื่อม WordPress ให้ใช้ Posts สำหรับบทความ

### Gallery

- เพิ่ม `/gallery` และเมนู Gallery ต่อจาก Blog ทั้งเดสก์ท็อปและมือถือ ใช้ Design System จาก Home
- แท็บ Photos / Videos สลับในหน้าเดียว หมวดหมู่เปลี่ยนตามประเภทสื่อและกลับ All เมื่อเปลี่ยนแท็บ
- ภาพใช้ Masonry Grid เปิด Lightbox พร้อมปุ่มก่อนหน้า/ถัดไป คีย์บอร์ด และปิดด้วย Escape
- วิดีโอแสดง Thumbnail 16:9 และสร้าง player เมื่อกดเล่นเท่านั้น ปิดแล้วหยุดเล่น
- View More เพิ่มรายการในหมวดที่เลือก ซ่อนเมื่อแสดงครบ ตามด้วย Booking CTA
- Draft ใช้สื่อสนามเดิมในโปรเจกต์ แยกข้อมูลไว้ที่ `lib/gallery.ts`; มีภาพ 11 รายการและคลิป Home 1 รายการ จึงยังไม่มี View More ในแท็บ Videos จนกว่าจะเพิ่มคลิปเกิน 9 รายการ
- เตรียมให้ลูกค้าอัปโหลด/จัดหมวด/เรียงลำดับ/เผยแพร่สื่อผ่าน WordPress ในเฟส CMS รายละเอียดและสื่อที่ต้องขอเพิ่มอยู่ใน [Gallery CMS plan](docs/gallery-cms.md)

### About

- เล่าประวัติและเอกลักษณ์ของสนาม และเหตุผลที่การชมมวยไทยสดเป็นประสบการณ์ที่ควรลองเมื่อมาภูเก็ต
- ใช้ภาพหรือวิดีโอจริงของสนาม ปิดด้วยแถบคำคมที่ลูกค้าอนุมัติและปุ่มจองตั๋ว

### Contact & Location

- แสดง Google Maps ของสนาม ที่อยู่ เบอร์โทร อีเมล WhatsApp วิธีเดินทาง และจุดสังเกต
- ใช้ปุ่ม “Get Directions” เปิดเส้นทางไปยังหมุด Google Maps ที่ตรวจสอบแล้ว

## แนวทางเทคนิค

- **Frontend** ใช้ Next.js, React และ Tailwind CSS เป็นหลัก แยกคอมโพเนนต์ที่ใช้ร่วมกันไว้ใน `components/` แยกข้อมูลตัวอย่างออกจาก UI เพื่อเปลี่ยนแหล่งข้อมูลได้ในภายหลัง
- **CMS ในเฟสถัดไป** ใช้ WordPress ให้ลูกค้าแก้เนื้อหาได้ พิจารณา Headless WordPress ผ่าน WPGraphQL และ Custom Post Type สำหรับ Fight Night พร้อมช่องข้อมูลวันที่และเวลา โปสเตอร์ คู่ชก สถานที่ ประเภทตั๋ว ราคา และภาพที่นั่ง ใช้ Pages และฟิลด์ตามโครงสร้างเนื้อหาสำหรับหน้าคงที่
- **ระบบขายตั๋วในเฟสถัดไป (ตัดสินใจ 16 พ.ย. 2569)** ใช้ WooCommerce จัดการ Cart, Checkout, Order, อีเมลยืนยัน และ Refund รับชำระผ่านปลั๊กอิน Opn Payments (Omise) รองรับ Guest Checkout ไม่บังคับล็อกอิน หน้า Cart, Checkout และ Order Received ใน Draft ให้ยึดโครงสร้างตาม WooCommerce เพื่อย้ายไปทำบน WordPress ได้ตรงกัน การออก PDF e-ticket ยังรอสรุป
- **การผูกรอบชกกับสินค้า (ตัดสินใจ 26 พ.ย. 2569 · แบบ B)** ใช้ Custom Post Type `Fight Night` หนึ่งโพสต์ต่อวัน เก็บวันที่ โปสเตอร์ สถานะ และจำนวนที่นั่ง (ถ้าต้องจำกัด) คู่กับสินค้า WooCommerce ตัวเดียวแบบ Variable ที่มีเพียง 2 Variation คือ Stadium และ Ringside ไม่สร้าง Variation ตามวันที่ ปลั๊กอินของโปรเจกต์ทำหน้าที่ดังนี้
  - Listing grid (shortcode หรือ block) แสดงเฉพาะรอบที่ยังไม่ผ่านตามเวลา `Asia/Bangkok` ให้ทีมลูกค้าอัปโปสเตอร์แยกรายวันได้ การ์ดแต่ละวันลิงก์ไปหน้า Book Tickets (Single Product) ที่ `/book-ticket/?date=2026-11-26` ตาม SEO Sitemap
  - หน้า Single Product เลือกวันจากลิงก์ไว้ให้ ผู้ใช้เปลี่ยนวัน เลือกประเภทตั๋วและจำนวน แล้ว Add to Cart ไป Checkout
  - เก็บวันที่เป็น cart item meta (`woocommerce_add_cart_item_data`) ตรวจวันที่ขายได้ก่อนเพิ่มลงตะกร้า (`woocommerce_add_to_cart_validation`) แสดงใน Cart, Checkout, Order และอีเมล (`woocommerce_get_item_data`, `woocommerce_checkout_create_order_line_item`)
  - ถ้าต้องจำกัดที่นั่งต่อวัน ให้นับยอดจาก Order สถานะ processing และ completed
  - ใน Frontend Draft ปัจจุบัน Upcoming fight nights และ Fight Schedule เทียบเท่า Listing grid ส่วน Book Ticket Step 2 (`/book-ticket/?date=…`) เทียบเท่าหน้า Single Product
  - ยังต้องยืนยัน: จำกัดที่นั่งต่อวันหรือแยกตาม Stadium/Ringside หรือไม่ หน้าบ้านเป็น WordPress theme หรือ headless (WooGraphQL หรือ Store API) และปลั๊กอินขายตั๋วที่เว็บเดิมใช้อยู่
- **ฟิลด์ Checkout (ตัดสินใจ 26 พ.ย. 2569)** ใช้ Billing fields ตามเว็บเดิม: First Name, Last Name, Country / Region, Street address, Apartment (optional), Town / City, State / County, Postcode / ZIP, Phone (optional), Email Address และ Order notes (optional)
- **WordPress local** โปรเจกต์อยู่ที่ `/Users/cotacticstaff/Documents/Bangla Boxing` รันด้วย Docker Compose (`bangla-boxing_app`, `bangla-boxing_db`) เปิดที่ `http://localhost:8040` เปลี่ยนจาก 8039 เพราะชนกับ DriveSure
- **บัญชีผู้ใช้ในเฟสถัดไป** พิจารณา Google, LINE หรือสมัครบัญชีผ่าน WordPress และใช้ JWT ตามแนวทางที่ยืนยัน เพื่อรองรับประวัติการจอง แหล่งข้อมูลรอบชกและ API สำหรับการจองจริงรอ URL และรายละเอียดจากทีม
- **Deployment** เป้าหมายคือ Next.js บน Vercel และ WordPress เป็นระบบจัดการเนื้อหา โดเมน UAT ที่ระบุคือ `uat1.cotactic.com` รายละเอียดการชี้โดเมนและการนำขึ้นเซิร์ฟเวอร์รอยืนยันในขั้นเผยแพร่
- **SEO ของ Draft** กำหนด title และ description รายหน้า ใช้ H1 หนึ่งรายการต่อหน้า จัดลำดับ H2 และ H3 ตามเนื้อหา ใช้ย่อหน้าที่อ่านง่าย และใส่ Open Graph title กับ description สำหรับ social preview พิจารณา structured data เพิ่มหลังข้อมูลพร้อมเผยแพร่

## แหล่งข้อมูลและสิ่งที่ต้องยืนยัน

- ใช้เว็บของลูกค้าเป็นแหล่งข้อมูลสำหรับประวัติสนาม บทความเดิม รายละเอียดการเดินทาง และสื่อที่ได้รับอนุญาต เว็บที่พบมีชื่อสนามและข้อความตรงกับบรีฟ ให้ทีมยืนยันว่าเป็นต้นทางสำหรับการย้ายเนื้อหา [Bangla Boxing Stadium](https://banglaboxingstadium.com/)
- ใช้ Patong Boxing Stadium เป็นตัวอย่าง UX สำหรับ Hero, Quick Booking, ปฏิทินและรายการแข่งขัน และโครงสร้างการสื่อสารเงื่อนไขตั๋ว หน้า Tickets ภาษาอังกฤษใช้เป็นตัวอย่างประกอบเมื่อ URL ภาษาไทยเข้าถึงไม่ได้ [Home](https://patongboxingstadiumticket.com/th) · [Schedule](https://patongboxingstadiumticket.com/th/schedule) · [Tickets ตามบรีฟ](https://patongboxingstadiumticket.com/th/tickets) · [Tickets ภาษาอังกฤษ](https://patongboxingstadiumticket.com/tickets)
- ก่อนเผยแพร่จริง ให้ทีมยืนยันแหล่งข้อมูลรอบชก ราคาและสิทธิ์ตั๋ว ข้อมูลติดต่อและหมุดแผนที่ นโยบาย ลิงก์และเนื้อหาบทความเดิม รวมถึงไฟล์โลโก้ วิดีโอ โปสเตอร์ ภาพมุมมองจากที่นั่ง และรีวิวจริง

## เกณฑ์รีวิว Draft

- เปิด Home บนมือถือและเดสก์ท็อปแล้วระบุได้ทันทีว่าสนามอยู่ที่ไหน มีการแข่งขันอะไร และเริ่มจองตรงไหน
- จองจาก Home และ Fight Schedule ไปยัง Fight Detail ของวันที่ถูกต้องได้ ค่าที่เลือกยังอยู่และยอดรวมตรงกับราคาต่อคนคูณจำนวนตั๋ว
- ใช้ปฏิทิน เมนู FAQ การ์ดรีวิว และตัวเลือกตั๋วได้ด้วยเมาส์ การสัมผัส และคีย์บอร์ด
- หน้าและลิงก์หลักเข้าถึงได้ ตรวจ title, description และลำดับหัวข้อ พร้อมแยกข้อมูลตัวอย่างให้เห็นชัดในเดโม
