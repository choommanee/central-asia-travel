"""AI Service — mock Claude API responses for MVP."""

import random


class AIService:
    """Mock AI service that returns realistic responses without calling Claude API."""

    def draft_outreach_email(self, supplier_name: str, supplier_email: str, deal_type: str, destination: str) -> dict:
        return {
            "subject": f"Partnership Opportunity — SilkRoute.ai × {supplier_name}",
            "body": (
                f"Dear {supplier_name} Team,\n\n"
                f"We are SilkRoute.ai, Central Asia's first AI-powered travel platform. "
                f"We connect international travelers with authentic local experiences.\n\n"
                f"We discovered your exceptional {deal_type} offerings in {destination} "
                f"and would love to feature them on our platform.\n\n"
                f"Benefits of partnering with us:\n"
                f"• Direct bookings — no OTA commissions (we charge only 10-12%)\n"
                f"• AI-optimized listings that rank well internationally\n"
                f"• Access to English-speaking travelers from 50+ countries\n\n"
                f"Would you be open to a quick conversation about featuring your "
                f"best {deal_type} packages on SilkRoute.ai?\n\n"
                f"Looking forward to hearing from you.\n\n"
                f"Best regards,\n"
                f"SilkRoute.ai Team\n"
                f"deals@silkroute.ai"
            ),
        }

    def draft_followup_email(self, supplier_name: str, original_subject: str) -> dict:
        return {
            "subject": f"Re: {original_subject}",
            "body": (
                f"Dear {supplier_name} Team,\n\n"
                f"I hope this message finds you well. I'm following up on my previous "
                f"email about featuring your offerings on SilkRoute.ai.\n\n"
                f"We've recently onboarded several agencies in the region and are seeing "
                f"strong demand from international travelers. We'd love to include your "
                f"packages as well.\n\n"
                f"If you're interested, even a brief 10-minute call would be enough "
                f"to get started.\n\n"
                f"Best regards,\nSilkRoute.ai Team"
            ),
        }

    def parse_reply(self, email_body: str) -> dict:
        prices = [45, 55, 65, 75, 85, 95, 120, 150]
        discounts = [10, 15, 18, 20, 22, 25]
        return {
            "interested": True,
            "price_offered": random.choice(prices),
            "currency": "USD",
            "discount_percentage": random.choice(discounts),
            "availability": "Year-round, peak season May-September",
            "min_group_size": random.choice([1, 2, 4]),
            "key_terms": [
                "Price includes guide and transport",
                "Meals can be added for extra fee",
                "Free cancellation 7 days before",
            ],
            "sentiment": "positive",
            "recommended_action": "ACCEPT",
        }

    def generate_listing(self, deal_type: str, destination: str, supplier_name: str, price: float) -> dict:
        templates = {
            "tour": {
                "title": f"Authentic {destination} Discovery with {supplier_name}",
                "description": (
                    f"Experience the magic of {destination} through the eyes of local experts. "
                    f"This carefully curated {deal_type} takes you beyond the tourist trails to discover "
                    f"hidden gems, ancient architecture, and vibrant local culture. "
                    f"Led by experienced guides who share fascinating stories and insider knowledge."
                ),
                "highlights": [
                    f"Expert local guide in {destination}",
                    "Skip-the-line access to major sites",
                    "Authentic local lunch included",
                    "Small group (max 12 people)",
                    "Hotel pickup and drop-off",
                ],
                "inclusions": [
                    "Professional English-speaking guide",
                    "Air-conditioned transport",
                    "All entrance fees",
                    "Traditional lunch",
                    "Bottled water",
                ],
                "exclusions": [
                    "International flights",
                    "Travel insurance",
                    "Personal expenses",
                    "Tips (optional)",
                ],
            },
            "hotel": {
                "title": f"Premium Stay at {supplier_name} — {destination}",
                "description": (
                    f"Enjoy world-class hospitality at {supplier_name} in the heart of {destination}. "
                    f"This property combines traditional architecture with modern comfort, "
                    f"offering the perfect base for exploring the city."
                ),
                "highlights": [
                    "Central location",
                    "Traditional decor",
                    "Rooftop terrace with views",
                    "Free WiFi",
                    "Daily breakfast included",
                ],
                "inclusions": ["Breakfast", "WiFi", "Airport shuttle", "Daily housekeeping"],
                "exclusions": ["Lunch/dinner", "Minibar", "Laundry"],
            },
        }

        t = templates.get(deal_type, templates["tour"])
        return {
            "title": t["title"],
            "description": t["description"],
            "highlights": t["highlights"],
            "inclusions": t["inclusions"],
            "exclusions": t["exclusions"],
        }

    def compare_prices(self, our_price: float, ota_price: float) -> dict:
        savings = round((1 - our_price / ota_price) * 100, 1) if ota_price > 0 else 0
        return {
            "our_price": our_price,
            "ota_price": ota_price,
            "savings_percentage": savings,
            "competitive": savings > 5,
            "recommendation": "PUBLISH" if savings > 10 else "REVIEW" if savings > 0 else "SKIP",
        }

    def suggest_counter_offer(self, original_price: float, offered_price: float) -> dict:
        target = round(original_price * 0.85, 2)
        return {
            "original_price": original_price,
            "offered_price": offered_price,
            "suggested_counter": target,
            "reasoning": (
                f"The offered price of ${offered_price} is acceptable but we can negotiate "
                f"to ${target} (15% below market) while maintaining a healthy margin. "
                f"This positions us competitively against Booking.com."
            ),
            "recommended_action": "COUNTER" if offered_price > target * 1.1 else "ACCEPT",
        }


# Singleton
ai_service = AIService()
