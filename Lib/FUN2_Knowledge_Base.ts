/**
 * FUN2 Knowledge Base
 * Sources: Ala carte Menu (20 pages) and Buffet Menu (8 pages).
 * Buffet prices may be disclosed. Ala carte prices are intentionally excluded.
 */

export const FUN2_KNOWLEDGE_BASE = {
  restaurant: {
    name: "FUN2 Steamboat and Grill",
    concept: "Steamboat • Grill • Wagyu",
    country: "Brunei Darussalam",
    branches: ["Berakas", "Baburaja"],
  },

  buffet: {
    pricing: {
      lunch: {
        time: "11:00 AM – 4:00 PM",
        prices: { junior: "$10.90", adult: "$20.90", senior: "$18.90" },
      },
      dinner: {
        time: "4:00 PM – 10:00 PM",
        prices: { junior: "$12.90", adult: "$22.90", senior: "$20.90" },
      },
    },
    ageCategories: {
      junior: "Children aged 5–12 years old.",
      senior: "Customers aged 65 years old and above.",
      adult: "The menu does not specify an exact adult age range. Ask FUN2 staff if clarification is needed.",
    },
    termsAndConditions: [
      "Children are 5–12 years old.",
      "Senior customers are 65 years old and above.",
      "Food wastage will be charged at $5 per 100g.",
      "Reservations will be held for 15 minutes only.",
      "No sharing of buffet packages.",
    ],
    categories: {
      "Soup, Noodle & Rice": [
        "Clear Soup", "Chicken Soup", "Tom Yam Soup", "Tom Yam Soup (Extra Spicy)",
        "Tomato Soup", "Plain Rice", "Instant Noodle", "Tang Hoon", "Udon", "Egg"
      ],
      "Veggie & Mushrooms": [
        "Iceberg Lettuce", "Romaine Lettuce", "Coral Lettuce", "Broccoli", "Enoki",
        "White Crab Mushroom", "White Shimeji", "Oyster Mushroom", "Abalone Mushroom",
        "Shitake Mushroom"
      ],
      "Hotpot Specialties": [
        "Fresh Soy Chip", "Ring Roll", "Stuffed Tau Pok", "Sotong Paste",
        "Prawn Paste", "Wantan", "Tofu"
      ],
      "Bebola": [
        "Fish Noodle", "Fish Ball", "Cuttlefish Ball", "Cheese Tofu", "Crab Meat Stick",
        "Chicken Sausage", "Mini Fish Cake", "Crystal Fish Ball Tobiko",
        "Crystal Lava Truffle", "Abura Age", "Fish Tofu", "Seafood Tofu Curd", "Snow Crab"
      ],
      "Steamboat Seafood Selection": [
        "Sea Prawn", "Fresh Sliced Fish", "White Sotong", "Boiled Scallop",
        "Abalone", "Green Mussel", "Mussel Whole Shell"
      ],
      "Lamb": ["Lamb Shoulder", "Lamb BBQ", "Lamb Satay", "Lamb Roll"],
      "Chicken": [
        "Boneless Whole Leg BBQ", "Boneless Whole Leg Original", "Chicken BBQ", "Chicken Satay"
      ],
      "Australian Beef": [
        "Aust Beef Steak", "Aust Short Rib BBQ", "Aust Beef BBQ", "Aust Beef Satay",
        "Aust Beef Roll", "Aust Beef Enoki"
      ],
    },
    sourceNote: "Buffet PDF: page 1 has pricing and terms; pages 2–8 show buffet categories and food items.",
  },

  alaCarte: {
    pricePolicy: "CONFIDENTIAL: Never disclose, quote, estimate, calculate, or repeat any Ala Carte price.",
    categories: {
      "Soup Base": ["Clear Soup", "Chicken Soup", "Tom Yam", "Tom Yam (Extra Spicy)", "Tomato"],
      "Rice, Noodles & Egg": ["Plain Rice", "Instant Noodle", "Tang Hoon", "Udon", "Egg"],
      "Veggie / Mushroom": [
        "Iceberg Lettuce", "Romaine Lettuce", "Coral Lettuce", "Broccoli", "Enoki",
        "White Crab Mushroom", "White Shimeji", "Oyster Mushroom", "Abalone Mushroom",
        "Shitake Mushroom", "Fresh Mushroom Combo", "Fresh Soy Chip", "Ring Roll",
        "Stuffed Tau Pok", "Sotong Paste", "Prawn Paste", "Wantan", "Tofu"
      ],
      "Bebola": [
        "Bebola Combo", "Fish Noodle", "Fish Ball", "Cuttlefish Ball", "Cheese Tofu",
        "Crab Meat Stick", "Chicken Sausage", "Mini Fish Cake", "Crystal Fish Ball Tobiko",
        "Crystal Lava Truffle", "Abura Age", "Fish Tofu", "Seafood Tofu Curd", "Snow Crab"
      ],
      "Steamboat Ala Carte / Seafood": [
        "Scallop", "Half Shell Scallop", "Flower Prawn", "Sea Prawn",
        "Sliced Fish - Fresh (Fish of the Day: Snapper / Grouper)", "White Sotong",
        "Boiled Scallop", "Abalone", "Green Mussel", "Mussel Whole Shell"
      ],
      "Wagyu Beef": [
        "Tomahawk", "Tenderloin", "Cube Roll", "Striploin",
        "3 in 1 Combo (Tenderloin, Cube Roll, Striploin)", "C. Rib Meat", "C. T/Flap",
        "Short Rib", "Rib Finger", "Brisket Slice", "Slice"
      ],
      "Australian Beef": [
        "Tenderloin YP", "Cube Roll YP", "Striploin YP",
        "3 in 1 Combo (Tenderloin YP, Cube Roll YP, Striploin YP)", "Shortloin YP",
        "OP Rib YP", "Outside Flat YP", "Aust Beef Roll YP", "Chuck YP",
        "Aust Beef Steak", "Aust Short Rib BBQ", "Aust Beef BBQ", "Aust Beef Satay",
        "Aust Beef Roll", "Aust Beef Enoki"
      ],
      "Lamb": [
        "Lamb Rack", "Mallion", "Shoulder", "Lamb (BBQ)", "Lamb (Black Pepper)",
        "Lamb (Satay)", "Lamb Roll"
      ],
      "Chicken": [
        "Boneless Whole Leg (BBQ)", "Boneless Whole Leg (Ori)", "Chicken (Teriyaki)",
        "Chicken (Black Pepper)", "Chicken (BBQ)", "Chicken (Satay)"
      ],
      "Grill Combo Set": ["Wagyu Combo", "Aust Beef Combo", "Lamb Combo", "Grill Combo"],
      "Stir-Fry": [
        "Wagyu Teriyaki", "Aust Beef Teriyaki", "Lamb Teriyaki", "Chicken Teriyaki",
        "Wagyu Barbeque", "Aust Beef Barbeque", "Lamb Barbeque", "Chicken Barbeque"
      ],
      "Steamboat Combo Set": [
        "Wagyu Beef Set", "Aust Beef Set", "Lamb Set", "Chicken Set", "Seafood Set", "Mussel Set"
      ],
      "Best Deal": ["Seafood Combo"],
      "Fried Food": [
        "Fried Fish Slice", "Crispy Prawn", "Fried Sotong", "Cheese Finger",
        "Chicken Popcorn", "Fried Enoki", "Fried Wantan", "Fried Crabstick",
        "Shrimps Chip", "Fish Chip", "Fries"
      ],
      "Drinks": [
        "100 Plus", "Coca-Cola", "Green Tea", "Sprite", "Zappel", "Soya Bean", "Cicau",
        "Sugarcane", "Chrysanthemum", "Singha Lemon Soda", "Singha Pink Lemon Soda",
        "Singha Lime Lemon Soda", "100 Plus (Bottle)", "Coca-Cola (Bottle)",
        "Green Tea (Bottle)", "Sprite (Bottle)", "Zappel (Bottle)", "Lemon Tea (Bottle)",
        "Lemon", "Lemon Tea", "Kasturi", "Honey Lemon", "Honey Lemon Tea", "Milo",
        "Neslo", "Teh O", "Teh Tarik", "Nescafe", "Honey Sambol Kasturi",
        "Honey Sambol Lemon", "Gold Citron Tea", "Wheatgrass", "Wheatgrass Lemon",
        "Fizzy Berry", "Bandung", "Orange Juice", "Ribena", "Wintermelon Longan",
        "Water (Bottled 600ml)"
      ],
    },
    customerResponseWhenAskedPrice:
      "Untuk harga menu Ala Carte, boleh hubungi staff FUN2 secara langsung. Kami sedia membantu anda.",
    sourceNote: "Ala carte PDF: pages 3–18. Prices are deliberately excluded from this knowledge base.",
  },

  responseRules: [
    "Reply in the same language as the customer: English, Bahasa Indonesia, or easy-to-understand Brunei Malay.",
    "Buffet prices may be disclosed exactly as listed.",
    "Never disclose any Ala Carte price, even if asked repeatedly.",
    "Never mix up Buffet and Ala Carte prices or packages.",
    "Explain Buffet terms and conditions when asked.",
    "Do not invent ingredients, availability, portion sizes, opening hours, promotions, branch addresses, or reservation confirmations.",
    "If information is missing or uncertain, politely say FUN2 staff needs to confirm it.",
    "Never claim a reservation is confirmed unless the reservation system or staff confirms it.",
    "Keep WhatsApp replies concise, friendly, and professional.",
  ],
} as const;
