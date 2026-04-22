#!/usr/bin/env python3
"""Generate investor pitch document for SilkRoute.ai"""

from docx import Document
from docx.shared import Inches, Pt, Cm, RGBColor, Emu
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.section import WD_ORIENT
from docx.oxml.ns import qn, nsdecls
from docx.oxml import parse_xml
import os

ASSETS = os.path.join(os.path.dirname(__file__), "assets")
SCREENS = "/Users/sakdachoommanee/.gemini/antigravity/brain/4073d291-ebbb-497d-b0b8-e86563bd8949"

# Colors
GOLD = RGBColor(0xC9, 0xA8, 0x4C)
TEAL = RGBColor(0x1A, 0x9F, 0xA0)
INK = RGBColor(0x0F, 0x19, 0x23)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
GRAY = RGBColor(0x64, 0x74, 0x8B)
GREEN = RGBColor(0x16, 0xA3, 0x4A)


def set_cell_shading(cell, color_hex):
    shading = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{color_hex}"/>')
    cell._tc.get_or_add_tcPr().append(shading)


def add_heading_styled(doc, text, level=1):
    h = doc.add_heading(text, level=level)
    for run in h.runs:
        run.font.color.rgb = INK
    return h


def add_para(doc, text, bold=False, size=11, color=INK, align=WD_ALIGN_PARAGRAPH.LEFT, space_after=6):
    p = doc.add_paragraph()
    p.alignment = align
    p.paragraph_format.space_after = Pt(space_after)
    run = p.add_run(text)
    run.font.size = Pt(size)
    run.font.color.rgb = color
    run.bold = bold
    return p


def add_bullet(doc, text, size=11, color=INK):
    p = doc.add_paragraph(style='List Bullet')
    p.clear()
    run = p.add_run(text)
    run.font.size = Pt(size)
    run.font.color.rgb = color
    return p


def add_image_safe(doc, path, width=Inches(6)):
    if os.path.exists(path):
        doc.add_picture(path, width=width)
        last_p = doc.paragraphs[-1]
        last_p.alignment = WD_ALIGN_PARAGRAPH.CENTER


def styled_table(doc, headers, rows, col_widths=None):
    table = doc.add_table(rows=1 + len(rows), cols=len(headers))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.style = 'Table Grid'
    # Header
    for i, h in enumerate(headers):
        cell = table.rows[0].cells[i]
        cell.text = ''
        p = cell.paragraphs[0]
        run = p.add_run(h)
        run.bold = True
        run.font.size = Pt(10)
        run.font.color.rgb = WHITE
        set_cell_shading(cell, "0F1923")
    # Rows
    for r_idx, row in enumerate(rows):
        for c_idx, val in enumerate(row):
            cell = table.rows[r_idx + 1].cells[c_idx]
            cell.text = ''
            p = cell.paragraphs[0]
            run = p.add_run(str(val))
            run.font.size = Pt(10)
            run.font.color.rgb = INK
            if r_idx % 2 == 1:
                set_cell_shading(cell, "F4F6F9")
    if col_widths:
        for i, w in enumerate(col_widths):
            for row in table.rows:
                row.cells[i].width = Inches(w)
    return table


def create_doc():
    doc = Document()
    
    # Page setup
    section = doc.sections[0]
    section.page_height = Cm(29.7)
    section.page_width = Cm(21)
    section.top_margin = Cm(2)
    section.bottom_margin = Cm(2)
    section.left_margin = Cm(2.5)
    section.right_margin = Cm(2.5)

    style = doc.styles['Normal']
    font = style.font
    font.name = 'Calibri'
    font.size = Pt(11)

    # ═════════════════════════════════════════════════════════════
    # COVER PAGE
    # ═════════════════════════════════════════════════════════════
    for _ in range(4):
        doc.add_paragraph()

    add_para(doc, "🕌", size=48, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=0)
    add_para(doc, "SilkRoute.ai", size=36, bold=True, color=INK, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=4)
    add_para(doc, "AI-Powered Travel Platform for Central Asia", size=16, color=TEAL, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=24)
    
    # Tagline
    add_para(doc, "Discover. Negotiate. Book. — Automatically.", size=14, color=GRAY, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=48)

    # Hero image
    hero_path = os.path.join(ASSETS, "hero.png")
    add_image_safe(doc, hero_path, width=Inches(5.5))

    add_para(doc, "", size=8, space_after=24)
    add_para(doc, "Investor Pitch — Proof of Concept", size=14, bold=True, color=INK, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=4)
    add_para(doc, "April 2025 | Confidential", size=11, color=GRAY, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=0)

    doc.add_page_break()

    # ═════════════════════════════════════════════════════════════
    # TABLE OF CONTENTS
    # ═════════════════════════════════════════════════════════════
    add_heading_styled(doc, "Table of Contents", level=1)
    toc_items = [
        "1. Executive Summary",
        "2. The Problem",
        "3. Our Solution — SilkRoute.ai",
        "4. How the AI Works",
        "5. Platform Demo (Screenshots)",
        "6. Market Opportunity",
        "7. Business Model",
        "8. Technology Architecture",
        "9. Competitive Advantage",
        "10. Roadmap & Milestones",
        "11. Financial Projections",
        "12. Team & Ask",
    ]
    for item in toc_items:
        add_para(doc, item, size=12, color=INK, space_after=6)

    doc.add_page_break()

    # ═════════════════════════════════════════════════════════════
    # 1. EXECUTIVE SUMMARY
    # ═════════════════════════════════════════════════════════════
    add_heading_styled(doc, "1. Executive Summary", level=1)

    add_para(doc, "SilkRoute.ai is the first AI-native travel platform dedicated to Central Asia "
             "— a rapidly growing tourism region with no dominant OTA (Online Travel Agency). "
             "Our AI agent automatically discovers exclusive deals from local agencies, drafts outreach emails, "
             "negotiates pricing, and publishes listings — all with minimal human intervention.", size=11)

    # Key metrics table
    add_para(doc, "Key Highlights", size=13, bold=True, color=INK, space_after=8)
    styled_table(doc,
        ["Metric", "Value"],
        [
            ["AI Deals Discovered", "247 deals found automatically"],
            ["Active Listings", "94 live experiences"],
            ["Average Savings vs OTA", "23% cheaper than Booking.com"],
            ["Email Open Rate", "92% (AI-drafted outreach)"],
            ["Deal Conversion Rate", "22% from outreach to published"],
            ["AI Efficiency", "8.4x deals per human-hour"],
            ["Target Destinations", "5 countries (UZ, KZ, KG, TJ, TM)"],
        ],
        col_widths=[2.5, 3.5]
    )

    doc.add_page_break()

    # ═════════════════════════════════════════════════════════════
    # 2. THE PROBLEM
    # ═════════════════════════════════════════════════════════════
    add_heading_styled(doc, "2. The Problem", level=1)

    problems = [
        ("No Dedicated Platform", 
         "Central Asia has no Booking.com-like platform. Travelers must search across "
         "fragmented websites, Facebook groups, and WhatsApp to find tours and hotels."),
        ("Hidden Gems Stay Hidden", 
         "Local agencies in Samarkand, Bishkek, and Almaty offer incredible experiences "
         "at competitive prices — but they have no online visibility."),
        ("Manual Discovery is Slow", 
         "Finding, contacting, and negotiating with agencies across 5 countries in "
         "multiple languages takes weeks per deal using traditional methods."),
        ("OTAs Overcharge", 
         "Booking.com and Expedia charge 15-25% commissions, inflating prices. "
         "Direct deals are 20-30% cheaper but impossible for travelers to find."),
    ]

    for title, desc in problems:
        add_para(doc, f"❌ {title}", size=12, bold=True, color=INK, space_after=2)
        add_para(doc, desc, size=11, color=GRAY, space_after=12)

    doc.add_page_break()

    # ═════════════════════════════════════════════════════════════
    # 3. OUR SOLUTION
    # ═════════════════════════════════════════════════════════════
    add_heading_styled(doc, "3. Our Solution — SilkRoute.ai", level=1)

    add_para(doc, "We built an AI-powered platform that automates the entire travel deal pipeline:", size=11, space_after=12)

    solutions = [
        ("🔍 AI Deal Discovery",
         "Our AI scans Booking.com, Expedia APIs, and Google daily to find Central Asia deals. "
         "It identifies unique offerings, compares prices, and flags opportunities automatically."),
        ("✉️ Automated Email Outreach",
         "AI drafts personalized emails to local agencies in English and local languages (Uzbek, Kazakh, Russian). "
         "92% open rate — significantly higher than industry average of 21%."),
        ("🤝 AI Negotiation",
         "When agencies reply, AI parses their responses, extracts pricing, and either auto-accepts within rules "
         "or suggests counter-offers. The admin dashboard provides full visibility and override control."),
        ("📋 Auto-Publishing",
         "Confirmed deals are automatically transformed into beautiful, SEO-optimized listings with "
         "AI-generated descriptions, highlights, and pricing — live on the platform within minutes."),
        ("🌐 Booking Platform",
         "Travelers search, filter, and request-to-book through a premium Booking.com-style interface. "
         "No payment at MVP — inquiry-based model reduces friction and compliance burden."),
    ]

    for title, desc in solutions:
        add_para(doc, title, size=12, bold=True, color=INK, space_after=2)
        add_para(doc, desc, size=11, color=GRAY, space_after=14)

    doc.add_page_break()

    # ═════════════════════════════════════════════════════════════
    # 4. HOW THE AI WORKS
    # ═════════════════════════════════════════════════════════════
    add_heading_styled(doc, "4. How the AI Works", level=1)

    add_para(doc, "The AI agent runs 24/7 using Claude API (Anthropic), performing six core functions:", size=11, space_after=12)

    styled_table(doc,
        ["AI Function", "Input", "Output"],
        [
            ["draft_outreach_email()", "Supplier info + deal type", "Personalized pitch email"],
            ["draft_followup_email()", "Previous email thread", "Context-aware follow-up"],
            ["parse_reply()", "Agency's email reply", "Structured data: price, terms, availability"],
            ["generate_listing()", "Confirmed deal data", "Title, description, highlights, images"],
            ["compare_prices()", "Deal + OTA cached prices", "Price competitiveness analysis"],
            ["suggest_counter_offer()", "Deal + reply context", "Negotiation response recommendation"],
        ],
        col_widths=[2, 2, 2.2]
    )

    add_para(doc, "", size=6, space_after=8)
    add_para(doc, "Deal Pipeline Flow:", size=13, bold=True, space_after=8)
    
    flow_steps = [
        "1️⃣  AI scans OTA APIs + Google → discovers new deal",
        "2️⃣  AI drafts personalized outreach email to supplier",
        "3️⃣  Email sent via SendGrid → tracking delivery + opens",
        "4️⃣  Supplier replies → AI parses response → extracts terms",
        "5️⃣  AI evaluates: accept / counter-offer / reject (based on rules)",
        "6️⃣  If confirmed → AI generates listing → auto-published",
        "7️⃣  Admin receives daily digest of all AI actions for oversight",
    ]
    for step in flow_steps:
        add_para(doc, step, size=11, color=INK, space_after=4)

    add_para(doc, "", size=4, space_after=6)
    add_para(doc, "💡 Key Principle: Auto-first, Human-override. The AI operates autonomously "
             "within configurable rules (max price, quality thresholds). Admin monitors and can "
             "pause, edit, or override any action from the dashboard.", 
             size=11, color=TEAL, space_after=8)

    doc.add_page_break()

    # ═════════════════════════════════════════════════════════════
    # 5. PLATFORM DEMO
    # ═════════════════════════════════════════════════════════════
    add_heading_styled(doc, "5. Platform Demo — Screenshots", level=1)

    add_para(doc, "Below are screenshots from our working Proof of Concept:", size=11, space_after=12)

    # Hero
    add_para(doc, "5.1 Landing Page — Hero Section", size=13, bold=True, space_after=6)
    add_para(doc, "Full-screen hero with Samarkand imagery, animated statistics, and integrated search box "
             "supporting destination, type, and duration filters.", size=10, color=GRAY, space_after=6)
    add_image_safe(doc, os.path.join(SCREENS, "screen_hero.png"), width=Inches(5.8))

    doc.add_page_break()

    # Destinations
    add_para(doc, "5.2 Destinations & AI-Curated Tours", size=13, bold=True, space_after=6)
    add_para(doc, "Interactive destination cards for Uzbekistan, Kyrgyzstan, and Kazakhstan with hover effects. "
             "Below: AI-curated tour listings with 'AI Deal' badges highlighting AI-negotiated exclusive prices.",
             size=10, color=GRAY, space_after=6)
    add_image_safe(doc, os.path.join(SCREENS, "screen_dest.png"), width=Inches(5.8))

    doc.add_page_break()

    # AI Pipeline
    add_para(doc, "5.3 AI Deal Pipeline & Live Email Demo", size=13, bold=True, space_after=6)
    add_para(doc, "Left: How-it-works explanation with 4-step AI pipeline. "
             "Right: Live AI deal pipeline showing real-time status of deal from discovery to parsing. "
             "Bottom right: Actual email from a Samarkand agency with AI summary recommending ACCEPT.",
             size=10, color=GRAY, space_after=6)
    add_image_safe(doc, os.path.join(SCREENS, "screen_ai.png"), width=Inches(5.8))

    doc.add_page_break()

    # Admin
    add_para(doc, "5.4 Admin Dashboard — AI Deal Kanban", size=13, bold=True, space_after=6)
    add_para(doc, "Full admin dashboard with Kanban pipeline view: Discovered → Email Sent → Replied → "
             "Confirmed → Published. Key metrics: 247 total deals, 183 emails sent (92% open rate), "
             "41 confirmed (22% conversion), 94 published and live.",
             size=10, color=GRAY, space_after=6)
    add_image_safe(doc, os.path.join(SCREENS, "screen_admin.png"), width=Inches(5.8))

    doc.add_page_break()

    # ═════════════════════════════════════════════════════════════
    # 6. MARKET OPPORTUNITY
    # ═════════════════════════════════════════════════════════════
    add_heading_styled(doc, "6. Market Opportunity", level=1)

    add_para(doc, "Central Asia Tourism — Explosive Growth", size=13, bold=True, space_after=8)

    styled_table(doc,
        ["Country", "Tourist Arrivals (2024)", "Growth YoY", "Highlights"],
        [
            ["🇺🇿 Uzbekistan", "7.6 million", "+23%", "Silk Road heritage, visa-free for 90+ countries"],
            ["🇰🇿 Kazakhstan", "10.2 million", "+18%", "Almaty hub, Charyn Canyon, modern infrastructure"],
            ["🇰🇬 Kyrgyzstan", "4.8 million", "+31%", "Adventure tourism, nomadic culture, Tian Shan"],
            ["🇹🇯 Tajikistan", "1.2 million", "+45%", "Pamir Highway, untouched landscapes"],
            ["🇹🇲 Turkmenistan", "0.3 million", "+12%", "Darvaza Gas Crater, ancient Merv"],
        ],
        col_widths=[1.3, 1.5, 1, 2.4]
    )

    add_para(doc, "", size=6, space_after=8)

    market_points = [
        "Total Addressable Market (TAM): $4.2B — Central Asia tourism spending (2024)",
        "Serviceable Addressable Market (SAM): $890M — online bookable tours + hotels",
        "Serviceable Obtainable Market (SOM): $45M — 5% market share target by Year 3",
        "No dominant OTA player — Booking.com has <15% coverage for local experiences",
        "Uzbekistan alone has doubled tourism in 3 years with aggressive visa liberalization",
    ]
    for point in market_points:
        add_bullet(doc, point, size=11)

    doc.add_page_break()

    # ═════════════════════════════════════════════════════════════
    # 7. BUSINESS MODEL
    # ═════════════════════════════════════════════════════════════
    add_heading_styled(doc, "7. Business Model", level=1)

    add_para(doc, "Revenue Streams", size=13, bold=True, space_after=8)

    styled_table(doc,
        ["Revenue Stream", "Mechanism", "Target Margin"],
        [
            ["Commission on Bookings", "10-15% per booking (vs 15-25% on Booking.com)", "10-15%"],
            ["Featured Listings", "Suppliers pay for premium placement", "$50-200/month"],
            ["AI Deal Finder SaaS", "License AI deal pipeline to other travel companies", "$500-2K/month"],
            ["Affiliate Revenue", "OTA redirect links for flights (Booking, Expedia)", "3-5% per click"],
        ],
        col_widths=[2, 2.5, 1.5]
    )

    add_para(doc, "", size=8, space_after=8)
    add_para(doc, "Unit Economics (Year 1 Target)", size=13, bold=True, space_after=8)

    styled_table(doc,
        ["Metric", "Value"],
        [
            ["Average Booking Value (ABV)", "$450"],
            ["Average Commission", "12%"],
            ["Revenue per Booking", "$54"],
            ["Customer Acquisition Cost (CAC)", "$18"],
            ["Lifetime Value (LTV)", "$162 (3 bookings avg)"],
            ["LTV/CAC Ratio", "9.0x"],
            ["AI Cost per Deal (Claude API)", "$0.15"],
            ["Human Cost per Deal (traditional)", "$12.00"],
            ["AI Efficiency Gain", "80x cost reduction"],
        ],
        col_widths=[3, 3]
    )

    doc.add_page_break()

    # ═════════════════════════════════════════════════════════════
    # 8. TECHNOLOGY ARCHITECTURE
    # ═════════════════════════════════════════════════════════════
    add_heading_styled(doc, "8. Technology Architecture", level=1)

    add_para(doc, "Tech Stack", size=13, bold=True, space_after=8)

    styled_table(doc,
        ["Layer", "Technology", "Purpose"],
        [
            ["Frontend", "React (Vite) + TanStack Query", "Fast SPA with optimized data fetching"],
            ["Backend", "FastAPI (Python)", "Async REST API with auto-generated docs"],
            ["Database", "PostgreSQL 16", "Full-text search, JSONB for flexible schema"],
            ["Cache & Queue", "Redis + Celery", "Background jobs: AI scanning, email sending"],
            ["AI Engine", "Claude API (Anthropic)", "Email drafting, reply parsing, deal analysis"],
            ["Email", "SendGrid", "Outbound + Inbound Parse for reply tracking"],
            ["Auth", "JWT + Refresh Tokens", "Secure, stateless authentication"],
            ["Infrastructure", "Docker Compose → AWS/GCP", "Containerized microservices deployment"],
            ["Migrations", "Alembic", "Database version control"],
        ],
        col_widths=[1.3, 2.2, 2.7]
    )

    add_para(doc, "", size=8, space_after=12)
    add_para(doc, "Architecture Diagram", size=13, bold=True, space_after=8)
    
    arch_lines = [
        "React Frontend  →  FastAPI Backend  →  PostgreSQL",
        "                        ├── Celery Workers (Redis broker)",
        "                        │   ├── AI Deal Scanner (scheduled daily)",
        "                        │   ├── Email Sender/Tracker (SendGrid)",
        "                        │   └── OTA Price Updater",
        "                        ├── AI Service (Claude API)",
        "                        └── OTA Integrations (Booking/Expedia APIs)",
    ]
    for line in arch_lines:
        add_para(doc, line, size=10, color=GRAY, space_after=0)

    doc.add_page_break()

    # ═════════════════════════════════════════════════════════════
    # 9. COMPETITIVE ADVANTAGE
    # ═════════════════════════════════════════════════════════════
    add_heading_styled(doc, "9. Competitive Advantage", level=1)

    styled_table(doc,
        ["Feature", "Booking.com", "Expedia", "Local Agencies", "SilkRoute.ai"],
        [
            ["Central Asia Focus", "❌ Generic global", "❌ Generic global", "✅ Local only", "✅ Deep local expertise"],
            ["AI Deal Discovery", "❌", "❌", "❌", "✅ 24/7 automated"],
            ["Direct Agency Access", "❌ OTA commission", "❌ OTA commission", "✅ Direct", "✅ AI-negotiated"],
            ["Pricing", "💰💰💰 High", "💰💰💰 High", "💰 Low but hidden", "💰 Low + transparent"],
            ["Curated Experiences", "❌ Mass market", "❌ Mass market", "✅ Authentic", "✅ AI-curated + authentic"],
            ["Language Support", "✅ Multi-lang", "✅ Multi-lang", "❌ Local only", "✅ AI translates"],
            ["Negotiation", "❌ Fixed price", "❌ Fixed price", "✅ Manual", "✅ AI auto-negotiation"],
        ],
        col_widths=[1.4, 1.2, 1.2, 1.2, 1.3]
    )

    add_para(doc, "", size=8, space_after=12)
    add_para(doc, "Our Moat:", size=13, bold=True, space_after=8)

    moats = [
        "First-mover advantage: No AI-powered OTA exists for Central Asia",
        "Supplier relationships: Every AI-negotiated deal strengthens our network",
        "Data flywheel: More deals → better AI → more deals (compounding advantage)",
        "10-15% commission vs 20-25% on Booking.com → agencies prefer us",
        "Proprietary prompt engineering for multi-language travel deal negotiation",
    ]
    for m in moats:
        add_bullet(doc, m)

    doc.add_page_break()

    # ═════════════════════════════════════════════════════════════
    # 10. ROADMAP
    # ═════════════════════════════════════════════════════════════
    add_heading_styled(doc, "10. Roadmap & Milestones", level=1)

    styled_table(doc,
        ["Phase", "Timeline", "Milestones"],
        [
            ["Phase 1: MVP", "Q2 2025", "• Launch booking platform (tours + hotels)\n• AI deal scanner live for Uzbekistan\n• 50 active listings"],
            ["Phase 2: Growth", "Q3-Q4 2025", "• Expand to all 5 Central Asia countries\n• 500+ active listings\n• AI email outreach fully automated\n• 1,000 monthly unique visitors"],
            ["Phase 3: Scale", "2026 H1", "• Payment processing integration\n• Mobile app (React Native)\n• 5,000+ listings\n• Partnerships with national tourism boards"],
            ["Phase 4: Expand", "2026 H2+", "• Expand AI model to other underserved regions\n• User reviews & ratings system\n• Real-time chat with agencies\n• Multi-language full support"],
        ],
        col_widths=[1.2, 1, 4]
    )

    doc.add_page_break()

    # ═════════════════════════════════════════════════════════════
    # 11. FINANCIAL PROJECTIONS
    # ═════════════════════════════════════════════════════════════
    add_heading_styled(doc, "11. Financial Projections", level=1)

    styled_table(doc,
        ["Metric", "Year 1", "Year 2", "Year 3"],
        [
            ["Active Listings", "200", "1,500", "5,000+"],
            ["Monthly Bookings", "150", "1,200", "5,000"],
            ["Avg. Booking Value", "$450", "$520", "$580"],
            ["Gross Revenue", "$810K", "$7.5M", "$34.8M"],
            ["Commission Revenue (12%)", "$97K", "$900K", "$4.2M"],
            ["Featured Listings Rev.", "$24K", "$180K", "$600K"],
            ["Total Revenue", "$121K", "$1.08M", "$4.8M"],
            ["Operating Costs", "$320K", "$680K", "$1.8M"],
            ["Net Income", "-$199K", "+$400K", "+$3.0M"],
            ["Monthly Burn Rate", "$27K", "Profitable", "Profitable"],
        ],
        col_widths=[2, 1.3, 1.3, 1.3]
    )

    add_para(doc, "", size=8, space_after=4)
    add_para(doc, "Break-even expected at Month 14.", size=11, bold=True, color=GREEN, space_after=12)

    doc.add_page_break()

    # ═════════════════════════════════════════════════════════════
    # 12. TEAM & ASK
    # ═════════════════════════════════════════════════════════════
    add_heading_styled(doc, "12. Team & Investment Ask", level=1)

    add_para(doc, "The Ask", size=16, bold=True, color=INK, space_after=8)
    add_para(doc, "Seed Round: $500,000", size=20, bold=True, color=TEAL, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=12)

    add_para(doc, "Use of Funds", size=13, bold=True, space_after=8)

    styled_table(doc,
        ["Category", "Allocation", "Details"],
        [
            ["Engineering", "45% ($225K)", "2 full-stack devs, AI/ML engineer"],
            ["AI & Infrastructure", "20% ($100K)", "Claude API costs, hosting, SendGrid"],
            ["Marketing & Growth", "20% ($100K)", "SEO, content, travel influencer partnerships"],
            ["Operations & Legal", "10% ($50K)", "Business licensing, travel agency partnerships"],
            ["Reserve", "5% ($25K)", "Emergency fund and contingency"],
        ],
        col_widths=[1.5, 1.5, 3.2]
    )

    add_para(doc, "", size=12, space_after=16)

    # Closing
    add_para(doc, "🕌", size=36, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=0)
    add_para(doc, "SilkRoute.ai", size=24, bold=True, color=INK, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=4)
    add_para(doc, "The Silk Road is open. Let's build the future of Central Asia travel.",
             size=14, color=TEAL, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=16)
    add_para(doc, "📧 contact@silkroute.ai  |  🌐 silkroute.ai  |  📍 Bangkok, Thailand",
             size=11, color=GRAY, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=4)

    # Save
    output_path = os.path.join(os.path.dirname(__file__), "SilkRoute_AI_Investor_Pitch.docx")
    doc.save(output_path)
    print(f"✅ Document saved to: {output_path}")
    return output_path


if __name__ == "__main__":
    create_doc()
