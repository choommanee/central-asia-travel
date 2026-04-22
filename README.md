# 🐫 SilkRoute.ai

**AI-Powered Travel Platform for Central Asia**

> Our AI discovers exclusive deals from local agencies in Uzbekistan, Kazakhstan, Kyrgyzstan & beyond — negotiating directly so you save 20-30% vs OTA prices.

---

## 🏗️ Architecture

```
┌──────────────────────────────────────────────────────┐
│                    Frontend (Vite)                     │
│          React + React Router + TanStack Query         │
│                  localhost:5173                         │
└──────────────────────┬───────────────────────────────┘
                       │ /api proxy
┌──────────────────────▼───────────────────────────────┐
│                 Backend (FastAPI)                       │
│       JWT Auth · 25+ endpoints · AI Service            │
│                  localhost:8000                         │
└──────────┬───────────────────┬───────────────────────┘
           │                   │
┌──────────▼──────┐  ┌────────▼──────────┐
│  PostgreSQL 16  │  │    Redis 7        │
│  7 tables       │  │    Celery broker   │
│  localhost:5432 │  │    localhost:6379   │
└─────────────────┘  └───────────────────┘
```

## ⚡ Quick Start

### Option A: Local Development

```bash
# 1. Start infrastructure
docker compose up -d db redis

# 2. Start backend
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
PYTHONPATH=. python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload

# 3. Seed database (first time)
PYTHONPATH=. python -m app.seed

# 4. Start frontend
cd ../frontend
npm install
npm run dev
```

### Option B: Docker Compose (Full Stack)

```bash
docker compose up --build
```

### Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@silkroute.ai` | `admin123` |
| Customer | `traveler@example.com` | `travel123` |

---

## 📋 Features

### Public Platform
- 🔍 **Search & Filter** — Full-text search, filter by destination/type/price/duration
- 📋 **Listing Detail** — Photos, inclusions, pricing, booking inquiry form
- 📩 **Booking Inquiries** — Request-to-book with guest details and dates
- 🔐 **JWT Auth** — Register, login, refresh tokens

### AI Deal Pipeline
- 🤖 **Deal Discovery** — Scans OTA APIs (Booking.com, Expedia) for Central Asia deals
- ✉️ **AI Email Outreach** — Drafts personalized emails to local agencies
- 🤝 **Negotiation** — AI parses replies, extracts pricing, suggests counter-offers
- 📋 **Auto-Listing** — AI generates listing from confirmed deal data

### Admin Dashboard
- 📊 **Analytics** — Deals found, conversion rate, listings, bookings
- 🗂️ **Deal Pipeline** — Kanban board with 6-stage workflow
- ✉️ **Email Manager** — View threads, approve AI-drafted emails
- 📋 **Listing Manager** — CRUD, toggle active/paused
- 🏢 **Supplier Directory** — Manage agencies, toggle auto-approve
- 📩 **Booking Inquiries** — Confirm/cancel customer inquiries

---

## 🗄️ Database Schema

| Table | Purpose |
|-------|---------|
| `users` | Auth, roles (admin/customer) |
| `listings` | Tours & hotels with full metadata |
| `suppliers` | Travel agencies and hotels |
| `bookings` | Customer inquiry-based bookings |
| `deals` | AI deal pipeline (6-stage status) |
| `email_threads` | Email communication tracking |
| `ota_price_cache` | OTA price comparison data |

---

## 🔌 API Endpoints

### Public
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/listings` | Search & filter listings |
| GET | `/api/listings/{slug}` | Listing detail |
| GET | `/api/destinations` | Available destinations |
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/login` | Login (JWT) |
| POST | `/api/auth/refresh` | Refresh token |

### Customer (Auth Required)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/bookings` | Create booking inquiry |
| GET | `/api/bookings/me` | My bookings |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET/POST/PUT | `/api/admin/deals` | Deal CRUD + status |
| GET/POST | `/api/admin/emails` | Email threads |
| POST | `/api/admin/emails/{id}/approve` | Approve & send |
| GET/POST/PUT/DELETE | `/api/admin/listings` | Listing management |
| GET/POST/PUT | `/api/admin/suppliers` | Supplier management |
| GET/PUT | `/api/admin/bookings` | Booking inquiries |
| GET | `/api/admin/analytics` | Dashboard stats |
| POST | `/api/admin/ai/scan-deals` | Trigger AI deal scan |
| POST | `/api/admin/ai/process-deal/{id}` | AI draft email |
| POST | `/api/admin/ai/generate-listing/{id}` | AI generate listing |

---

## 🧰 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, React Router, TanStack Query |
| Backend | FastAPI, SQLAlchemy 2.0, Pydantic v2 |
| Database | PostgreSQL 16 |
| Cache/Broker | Redis 7 |
| Background | Celery 5.4 |
| Auth | JWT (python-jose) |
| AI | Claude API (mock in MVP) |
| Email | SendGrid (mock in MVP) |
| Migrations | Alembic |

---

## 📁 Project Structure

```
central-asia-travel/
├── backend/
│   ├── app/
│   │   ├── api/              # API routes
│   │   │   ├── admin/        # Admin endpoints (6 modules)
│   │   │   ├── auth.py       # JWT auth
│   │   │   ├── bookings.py   # Customer bookings
│   │   │   ├── destinations.py
│   │   │   ├── listings.py   # Public listings
│   │   │   └── deps.py       # Dependency injection
│   │   ├── models/           # SQLAlchemy models (7)
│   │   ├── schemas/          # Pydantic schemas
│   │   ├── services/         # AI service + prompts
│   │   │   └── prompts/      # 6 AI prompt templates
│   │   ├── workers/          # Celery tasks
│   │   ├── config.py         # Settings
│   │   ├── database.py       # DB engine
│   │   ├── main.py           # FastAPI app
│   │   └── seed.py           # Demo data seeder
│   ├── alembic/              # DB migrations
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── api/              # Axios client + React Query hooks
│   │   ├── components/       # Reusable components
│   │   ├── pages/            # Route pages
│   │   │   └── admin/        # Admin dashboard (6 pages)
│   │   ├── stores/           # Auth + Toast contexts
│   │   ├── App.jsx           # Router setup
│   │   ├── main.jsx          # Entry point
│   │   └── index.css         # Design system
│   ├── package.json
│   └── vite.config.js
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## 🚀 Production Deployment

1. Set `AI_MOCK=false` and provide `CLAUDE_API_KEY`
2. Configure `SENDGRID_API_KEY` for real email delivery
3. Change `SECRET_KEY` to a strong random value
4. Set `DEBUG=false`
5. Build frontend: `cd frontend && npm run build`
6. Serve via Nginx or a CDN

---

## 📅 แผนการพัฒนาโปรเจกต์ (Project Plan)
แบ่งการพัฒนาโปรเจกต์ออกเป็น 4 Phase (ประมาณ 1.5 - 2 เดือนต่อวงจร) เพื่อให้ทีมประสานงานได้ง่ายขึ้น:

### Phase 1: Core OTA Platform & Setup (สัปดาห์ที่ 1 - 2)
**เป้าหมาย:** สร้างระบบจองแพ็กเกจทัวร์พื้นฐาน (Online Travel Agency)
*   พัฒนาหน้าเว็บค้นหาเส้นทางและแพ็กเกจทัวร์ (Search & Filter) 
*   พัฒนาระบบรายละเอียดแพ็กเกจ (Listing Detail) และฟอร์มสอบถามการจอง (Booking Inquiries)
*   ระบบจัดการผู้ใช้งาน (Customer Auth) และ Dashboard สำหรับ Admin และ Supplier

### Phase 2: AI Deal Pipeline & Integration (สัปดาห์ที่ 3 - 4)
**เป้าหมาย:** พัฒนาระบบค้นหาดีลและเจรจากับ Agency อัตโนมัติ
*   เชื่อมต่อ OTA APIs (เช่น Booking.com, Expedia) เพื่อเทียบราคาแบบ Real-time
*   พัฒนาระบบ **AI Email Outreach** ให้ดราฟต์อีเมลเจรจาต่อรองกับเอเจนซี่ท้องถิ่นอัตโนมัติ
*   สร้างระบบ **Auto-Listing** ให้ AI สร้างรายการทัวร์ทันทีเมื่อปิดดีลสำเร็จ

### Phase 3: Itinerary Gen AI (mTrip) & Cross-Promo (สัปดาห์ที่ 5 - 6)
**เป้าหมาย:** ระบบ AI จัดทริปส่วนตัวและการโปรโมตข้ามแพลตฟอร์ม
*   พัฒนา **Itinerary Gen AI (mTrip)** เพื่อสร้างแผนการเดินทาง (Itinerary) เฉพาะบุคคลตามความชอบ
*   เปิดระบบ Cross-Promotion ส่งต่อนักท่องเที่ยวให้เข้าถึงสินค้าท้องถิ่นจากแพลตฟอร์ม **Central Asia Trading**

### Phase 4: Full Automation, Polish & Deploy (สัปดาห์ที่ 7 - 8)
**เป้าหมาย:** ปรับปรุง UI/UX, ทดสอบระบบ และเตรียมเปิดตัว
*   ปรับปรุงหน้าตาเว็บ (UI/UX) ฝั่ง Frontend ให้สวยงามและ Responsive บนทุกอุปกรณ์
*   ทดสอบระบบจอง ระบบ AI และระบบชำระเงินให้ทำงานครบ Flow (End-to-End)
*   เตรียม Deploy สู่ Production และตั้งค่าระบบ Analytics สำหรับติดตามยอดจอง

---

## 🤖 วิธีการใช้งานร่วมกับ Antigravity (สำหรับ Non-Developer)

โปรเจกต์นี้รองรับการพัฒนาต่อยอดด้วย **Antigravity (AI Coding Assistant)** คุณไม่ต้องเขียนโค้ดเอง แค่มอบหมายงานตาม Phase ต่างๆ ด้วย Prompt เหล่านี้:

### เริ่มต้นการทำงานตาม Phase
ให้คุณเปิด Antigravity ขึ้นมาในโปรเจกต์นี้ และพิมพ์คำสั่งตามตัวอย่าง:
> "ช่วยเริ่มงาน **Phase 1: Core OTA Platform** โดยช่วยสร้างหน้า **Listing Detail** (รายละเอียดแพ็กเกจทัวร์) ฝั่ง Frontend พร้อมกับเชื่อมต่อ API ดึงข้อมูลจาก Backend ให้หน่อย"

> "ช่วยพัฒนาระบบใน **Phase 2** โดยเขียนโค้ดให้ **AI Email Outreach** สามารถดราฟต์อีเมลภาษาอังกฤษเพื่อเจรจาต่อรองราคาโรงแรมในอุซเบกิสถาน โดยใช้ Claude API (อยู่ในส่วน `backend/app/services`)"

### การตรวจสอบการทำงานและแก้ไขหน้าเว็บ
> "ช่วยอัปเดตหน้า Dashboard ของ Admin ตรงส่วน **Deal Pipeline** ให้รองรับการทำงานแบบ Kanban Board (ลากวางได้) ให้หน่อย"

> "ช่วยรัน `docker compose up --build` เพื่อให้ฉันทดสอบหน้าเว็บและ API ว่าทำงานได้ตามปกติไหม"

> "ตอนกดส่งฟอร์ม Booking ฝั่ง Frontend มี Error แจ้งเตือนขึ้นมา ช่วยดูโค้ดแล้วหาวิธีแก้ Error ให้ที"

**เคล็ดลับสำคัญ:**
1. **ทำงานทีละส่วน:** สั่งให้ทำทีละฟีเจอร์ เช่น ทำหน้าเว็บให้เสร็จก่อน แล้วค่อยสั่งให้ทำ API เพื่อป้องกันความสับสน
2. **แก้ไขปัญหา (Debug):** ถ้าเจอ Error ในหน้าเว็บ ไม่ต้องตกใจ แค่ก็อปปี้ข้อความ Error หรือถ่ายรูปหน้าจอ ส่งมาให้ Antigravity แล้วสั่งว่า *"ช่วยแก้ปัญหานี้ให้หน่อย"* 
3. **การเก็บผลงาน:** เมื่อแก้โค้ดแต่ละส่วนเสร็จแล้ว ให้สั่ง *"ช่วย Commit โค้ดที่แก้ไปทั้งหมด และ Push ขึ้น Branch main ให้ด้วย"*

---

## 📄 License

MIT — Built with ❤️ for Central Asia
