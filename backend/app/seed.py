"""Seed database with demo data from the POC."""

from app.database import SessionLocal, engine, Base
from app.models.user import User, UserRole
from app.models.supplier import Supplier, SupplierType
from app.models.listing import Listing, ListingType, PricePer, ListingSource, ListingStatus
from app.models.deal import Deal, DealStatus, DealType
from app.models.email_thread import EmailThread, EmailDirection, EmailStatus
from app.services.auth import hash_password
from datetime import datetime, timezone, timedelta


def seed():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    try:
        # Check if already seeded
        if db.query(User).first():
            print("⚠️  Database already seeded. Skipping.")
            return

        print("🌱 Seeding database...")

        # ─── USERS ───
        admin = User(
            email="admin@silkroute.ai",
            password_hash=hash_password("admin123"),
            name="SilkRoute Admin",
            role=UserRole.ADMIN,
        )
        customer = User(
            email="traveler@example.com",
            password_hash=hash_password("travel123"),
            name="Alex Traveler",
            role=UserRole.CUSTOMER,
            phone="+1-555-0123",
        )
        db.add_all([admin, customer])
        db.flush()
        print(f"  ✅ Users: admin ({admin.email}) / customer ({customer.email})")

        # ─── SUPPLIERS ───
        suppliers_data = [
            {"name": "Blue Domes Travel Agency", "type": SupplierType.TOUR_AGENCY, "email": "info@bluedomes.uz",
             "country": "Uzbekistan", "city": "Samarkand", "contact_person": "Bobur Karimov",
             "website": "https://bluedomes.uz", "auto_approve": True},
            {"name": "Silk Road Journeys", "type": SupplierType.TOUR_AGENCY, "email": "tours@silkroadjourneys.com",
             "country": "Uzbekistan", "city": "Bukhara", "contact_person": "Nilufar Rashidova",
             "website": "https://silkroadjourneys.com"},
            {"name": "Nomad's Land Adventures", "type": SupplierType.TOUR_AGENCY, "email": "info@nomadsland.kg",
             "country": "Kyrgyzstan", "city": "Bishkek", "contact_person": "Azamat Turgunov",
             "website": "https://nomadsland.kg"},
            {"name": "Steppe Eagle Tours", "type": SupplierType.TOUR_AGENCY, "email": "tours@steppeeagle.kz",
             "country": "Kazakhstan", "city": "Almaty", "contact_person": "Daulet Nazarbayev",
             "website": "https://steppeeagle.kz"},
            {"name": "Heritage Hotel Samarkand", "type": SupplierType.HOTEL, "email": "reservations@heritage-samarkand.com",
             "country": "Uzbekistan", "city": "Samarkand", "contact_person": "Dilshod Umarov"},
            {"name": "Yurt Camp Issyk-Kul", "type": SupplierType.HOTEL, "email": "stay@yurtcamp.kg",
             "country": "Kyrgyzstan", "city": "Karakol", "contact_person": "Bermet Asanova"},
        ]
        suppliers = []
        for s in suppliers_data:
            supplier = Supplier(**s)
            db.add(supplier)
            suppliers.append(supplier)
        db.flush()
        print(f"  ✅ Suppliers: {len(suppliers)} created")

        # ─── LISTINGS (from POC mock data) ───
        listings_data = [
            {
                "type": ListingType.TOUR, "title": "Samarkand Heritage Walk — Registan, Shah-i-Zinda & Beyond",
                "description": "Unlock 2,500 years of history on this immersive walking tour through Samarkand's legendary monuments. Your expert local guide will lead you through the iconic Registan Square, the mystical Shah-i-Zinda necropolis, and the stunning Bibi-Khanym Mosque. Along the way, discover hidden courtyards, sample traditional bread from a local tandoor, and hear tales of Tamerlane's empire that built this incredible city.",
                "slug": "samarkand-heritage-walk",
                "destination_city": "Samarkand", "destination_country": "Uzbekistan",
                "images": ["/assets/hero.png"], "price_amount": 85, "price_per": PricePer.PERSON,
                "duration_days": 1, "source": ListingSource.DIRECT_DEAL, "supplier_id": 1,
                "status": ListingStatus.ACTIVE, "ai_generated": True, "rating": 4.9, "review_count": 127,
                "highlights": ["UNESCO World Heritage sites", "Local tandoor bread tasting", "Expert historian guide", "Skip-the-line access", "Small group (max 10)"],
                "inclusions": ["Professional English-speaking guide", "All entrance fees", "Traditional lunch", "Hotel pickup/drop-off", "Bottled water"],
                "exclusions": ["International flights", "Travel insurance", "Personal expenses", "Tips (optional)"],
            },
            {
                "type": ListingType.TOUR, "title": "Silk Road Caravan — 7-Day Uzbekistan Grand Tour",
                "description": "Follow the ancient Silk Road through Uzbekistan's most spectacular cities. This week-long adventure takes you from Tashkent's bustling bazaars through the desert to Khiva's perfectly preserved old town, Bukhara's trading domes, and Samarkand's monumental architecture. Travel in comfort with a private driver and experienced guide.",
                "slug": "silk-road-caravan-7day",
                "destination_city": "Tashkent", "destination_country": "Uzbekistan",
                "images": ["/assets/uzbekistan_market.png"], "price_amount": 1290, "price_per": PricePer.PERSON,
                "duration_days": 7, "source": ListingSource.DIRECT_DEAL, "supplier_id": 2,
                "status": ListingStatus.ACTIVE, "ai_generated": True, "rating": 4.8, "review_count": 89,
                "highlights": ["3 UNESCO cities", "Private driver & guide", "Traditional homestay night", "Cooking class included", "Desert camping option"],
                "inclusions": ["All accommodation (4-star)", "Private transport", "English-speaking guide", "Daily breakfast & 3 dinners", "All entrance fees"],
                "exclusions": ["International flights", "Visa fees", "Travel insurance", "Lunches", "Personal expenses"],
            },
            {
                "type": ListingType.TOUR, "title": "Kyrgyzstan Nomadic Experience — Tian Shan & Ala-Kul Trek",
                "description": "Immerse yourself in the nomadic culture of Kyrgyzstan with this unforgettable trekking adventure through the Tian Shan mountains. Stay in traditional yurts, ride horses across alpine meadows, and trek to the stunning turquoise Ala-Kul lake at 3,500m altitude.",
                "slug": "kyrgyzstan-nomadic-trek",
                "destination_city": "Karakol", "destination_country": "Kyrgyzstan",
                "images": ["/assets/kyrgyzstan.png"], "price_amount": 1580, "price_per": PricePer.PERSON,
                "duration_days": 10, "source": ListingSource.DIRECT_DEAL, "supplier_id": 3,
                "status": ListingStatus.ACTIVE, "ai_generated": True, "rating": 4.9, "review_count": 64,
                "highlights": ["Ala-Kul Lake (3,500m)", "Authentic yurt stays", "Horse riding included", "Eagle hunting demo", "Son-Kul lake sunset"],
                "inclusions": ["Mountain guide", "All yurt accommodation", "3 meals daily on trek", "Horse rental (2 days)", "Transport from Bishkek"],
                "exclusions": ["International flights", "Travel insurance", "Sleeping bag rental ($5/day)", "Tips"],
            },
            {
                "type": ListingType.TOUR, "title": "Kazakhstan Golden Eagle Adventure — Almaty to Charyn",
                "description": "Discover Kazakhstan's dramatic landscapes from the cosmopolitan streets of Almaty to the Mars-like Charyn Canyon. This adventure combines urban exploration, mountain hiking in the Tian Shan foothills, and a night under the stars at one of Central Asia's most spectacular natural wonders.",
                "slug": "kazakhstan-golden-eagle",
                "destination_city": "Almaty", "destination_country": "Kazakhstan",
                "images": ["/assets/kazakhstan.png"], "price_amount": 890, "price_per": PricePer.PERSON,
                "duration_days": 5, "source": ListingSource.DIRECT_DEAL, "supplier_id": 4,
                "status": ListingStatus.ACTIVE, "ai_generated": True, "rating": 4.7, "review_count": 45,
                "highlights": ["Charyn Canyon (5 hrs)", "Big Almaty Lake trek", "Kazakh horse meat tasting", "Zenkov Cathedral visit", "Shymbulak cable car"],
                "inclusions": ["4WD transport", "Professional guide", "2 nights camping gear", "2 nights hotel (3-star)", "Daily breakfast"],
                "exclusions": ["Flights", "Visa fees", "Travel insurance", "Lunches & dinners", "Tips"],
            },
            {
                "type": ListingType.HOTEL, "title": "Heritage Boutique Hotel — Heart of Samarkand",
                "description": "Stay in a beautifully restored 19th-century merchant house just steps from the Registan. The Heritage Boutique Hotel combines traditional Uzbek architecture — hand-carved wooden columns, ceramic-tiled courtyards — with modern comforts including air conditioning, fast WiFi, and a rooftop restaurant with panoramic views of Samarkand's skyline.",
                "slug": "heritage-boutique-samarkand",
                "destination_city": "Samarkand", "destination_country": "Uzbekistan",
                "images": ["/assets/hero.png"], "price_amount": 75, "price_per": PricePer.NIGHT,
                "duration_days": None, "source": ListingSource.DIRECT_DEAL, "supplier_id": 5,
                "status": ListingStatus.ACTIVE, "ai_generated": False, "rating": 4.8, "review_count": 203,
                "highlights": ["5-min walk to Registan", "Rooftop restaurant", "Traditional courtyard", "Free airport pickup", "Breakfast included"],
                "inclusions": ["Daily breakfast", "WiFi", "Airport pickup", "Daily housekeeping", "Welcome tea ceremony"],
                "exclusions": ["Lunch/dinner", "Minibar", "Laundry service"],
            },
            {
                "type": ListingType.TOUR, "title": "Bukhara Artisan Workshop — Ceramics, Silk & Metalwork",
                "description": "Spend a full day exploring Bukhara's living craft traditions with master artisans. Visit a 6th-generation ceramic workshop, watch silk being woven on traditional looms, and try your hand at Bukhara's famous metalwork. End the day with a home-cooked meal in an artisan family's traditional house.",
                "slug": "bukhara-artisan-workshop",
                "destination_city": "Bukhara", "destination_country": "Uzbekistan",
                "images": ["/assets/uzbekistan_market.png"], "price_amount": 65, "price_per": PricePer.PERSON,
                "duration_days": 1, "source": ListingSource.DIRECT_DEAL, "supplier_id": 2,
                "status": ListingStatus.ACTIVE, "ai_generated": True, "rating": 4.9, "review_count": 78,
                "highlights": ["Meet master artisans", "Hands-on ceramic workshop", "Silk weaving demonstration", "Home-cooked lunch", "Take home your creation"],
                "inclusions": ["All workshop materials", "Master artisan guides", "Traditional lunch", "Your ceramic piece", "Hotel pickup"],
                "exclusions": ["Transport to Bukhara", "Additional purchases", "Tips"],
            },
        ]

        for ld in listings_data:
            listing = Listing(**ld)
            db.add(listing)
        db.flush()
        print(f"  ✅ Listings: {len(listings_data)} created")

        # ─── DEALS ───
        now = datetime.now(timezone.utc)
        deals_data = [
            {"supplier_id": 1, "listing_id": 1, "status": DealStatus.PUBLISHED, "deal_type": DealType.TOUR,
             "source_url": "https://booking.com/samarkand-tours", "original_price": 110, "negotiated_price": 85,
             "ai_summary": "Negotiated 23% below Booking.com price. Agency eager for partnership."},
            {"supplier_id": 2, "listing_id": 2, "status": DealStatus.PUBLISHED, "deal_type": DealType.TOUR,
             "source_url": "https://expedia.com/uzbekistan", "original_price": 1650, "negotiated_price": 1290,
             "ai_summary": "Premium 7-day package. 22% savings secured through direct negotiation."},
            {"supplier_id": 3, "listing_id": 3, "status": DealStatus.PUBLISHED, "deal_type": DealType.TOUR,
             "source_url": "https://booking.com/kyrgyzstan-trek", "original_price": 2100, "negotiated_price": 1580,
             "ai_summary": "Unique nomadic experience. 25% below OTA. Exclusive to SilkRoute."},
            {"supplier_id": 4, "listing_id": 4, "status": DealStatus.CONFIRMED, "deal_type": DealType.TOUR,
             "original_price": 1150, "negotiated_price": 890,
             "ai_summary": "Kazakhstan adventure deal confirmed. Awaiting listing generation."},
            {"supplier_id": 5, "status": DealStatus.REPLIED, "deal_type": DealType.HOTEL,
             "source_url": "https://booking.com/heritage-samarkand", "original_price": 95,
             "ai_summary": "Hotel replied with $75/night offer. 21% below Booking.com."},
            {"supplier_id": 6, "status": DealStatus.EMAIL_SENT, "deal_type": DealType.HOTEL,
             "ai_summary": "Yurt camp outreach sent. Awaiting reply."},
            {"supplier_id": 3, "status": DealStatus.EMAIL_DRAFTED, "deal_type": DealType.TOUR,
             "original_price": 750,
             "ai_summary": "New horse trekking deal discovered. Draft email ready for review."},
            {"supplier_id": 1, "status": DealStatus.DISCOVERED, "deal_type": DealType.TOUR,
             "source_url": "https://google.com/search?q=samarkand+sunset+tours", "original_price": 45,
             "ai_summary": "Sunset Registan tour discovered. Price 30% below similar tours."},
        ]
        for dd in deals_data:
            deal = Deal(**dd)
            db.add(deal)
        db.flush()
        print(f"  ✅ Deals: {len(deals_data)} created")

        # ─── EMAIL THREADS ───
        emails_data = [
            {"deal_id": 1, "supplier_id": 1, "direction": EmailDirection.OUTBOUND,
             "subject": "Partnership Opportunity — SilkRoute.ai × Blue Domes Travel",
             "body": "Dear Blue Domes Team,\n\nWe are SilkRoute.ai, Central Asia's first AI-powered travel platform...",
             "status": EmailStatus.REPLIED, "ai_drafted": True, "approved_by": admin.id,
             "sent_at": now - timedelta(days=10), "replied_at": now - timedelta(days=7)},
            {"deal_id": 1, "supplier_id": 1, "direction": EmailDirection.INBOUND,
             "subject": "Re: Partnership Opportunity — SilkRoute.ai",
             "body": "Dear SilkRoute Team, thank you for your message. We are very interested in featuring our Samarkand historical tours on your platform. We can offer exclusive rates of $75/person for groups of 4+ — a 22% discount from our standard rates. We also have new sunset Registan access not available anywhere online yet...",
             "status": EmailStatus.REPLIED, "ai_drafted": False, "replied_at": now - timedelta(days=7)},
            {"deal_id": 2, "supplier_id": 2, "direction": EmailDirection.OUTBOUND,
             "subject": "Partnership Opportunity — SilkRoute.ai × Silk Road Journeys",
             "body": "Dear Silk Road Journeys Team,\n\nWe discovered your exceptional 7-day Grand Tour...",
             "status": EmailStatus.REPLIED, "ai_drafted": True, "approved_by": admin.id,
             "sent_at": now - timedelta(days=14)},
            {"deal_id": 6, "supplier_id": 6, "direction": EmailDirection.OUTBOUND,
             "subject": "Partnership Opportunity — SilkRoute.ai × Yurt Camp Issyk-Kul",
             "body": "Dear Yurt Camp Team,\n\nWe are SilkRoute.ai and we'd love to feature your unique yurt stays...",
             "status": EmailStatus.SENT, "ai_drafted": True, "approved_by": admin.id,
             "sent_at": now - timedelta(days=2)},
            {"deal_id": 7, "supplier_id": 3, "direction": EmailDirection.OUTBOUND,
             "subject": "New Opportunity — Horse Trekking Partnership",
             "body": "Dear Nomad's Land Team,\n\nWe noticed your new horse trekking program...",
             "status": EmailStatus.DRAFTED, "ai_drafted": True},
        ]
        for ed in emails_data:
            thread = EmailThread(**ed)
            db.add(thread)
        db.flush()
        print(f"  ✅ Email threads: {len(emails_data)} created")

        db.commit()
        print("\n🎉 Database seeded successfully!")
        print(f"   Admin login: admin@silkroute.ai / admin123")
        print(f"   Customer login: traveler@example.com / travel123")

    except Exception as e:
        db.rollback()
        print(f"❌ Seed failed: {e}")
        raise
    finally:
        db.close()


if __name__ == "__main__":
    seed()
