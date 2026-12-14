"use strict";
const demoVendors = [
  {
    "id": 1,
    "name": "Tunde’s Caps",
    "state": "Lagos",
    "area": "Ikeja",
    "rating": 4.8,
    "reviews": 32,
    "month": 4.9,
    "monthCount": 8,
    "description": "Everyday caps with a little personality. Discover easy favourites for your next outing."
  },
  {
    "id": 2,
    "name": "Ada’s Collection",
    "state": "Lagos",
    "area": "Surulere",
    "rating": 4.6,
    "reviews": 48,
    "month": 4.7,
    "monthCount": 12,
    "description": "Beautiful bags for your everyday plans. Independent fashion, thoughtfully selected."
  },
  {
    "id": 3,
    "name": "Sole Street",
    "state": "Lagos",
    "area": "Lagos Mainland",
    "rating": 4.7,
    "reviews": 26,
    "month": 4.8,
    "monthCount": 6,
    "description": "Fresh pairs and comfortable everyday footwear."
  },
  {
    "id": 4,
    "name": "Glow Corner",
    "state": "Lagos",
    "area": "Eti-Osa",
    "rating": 4.9,
    "reviews": 19,
    "month": 4.8,
    "monthCount": 5,
    "description": "Simple additions to your daily beauty routine."
  },
  {
    "id": 5,
    "name": "The Cap Room",
    "state": "Oyo",
    "area": "Ibadan North",
    "rating": 4.5,
    "reviews": 14,
    "month": 4.5,
    "monthCount": 4,
    "description": "Relaxed essentials and caps for everyday wear."
  },
  {
    "id": 6,
    "name": "Everyday Finds",
    "state": "Abuja FCT",
    "area": "Abuja Municipal (AMAC)",
    "rating": 4.7,
    "reviews": 21,
    "month": 4.6,
    "monthCount": 5,
    "description": "A small collection of practical favourites for your wardrobe."
  },
  {
    "id": 7,
    "name": "Mainland Motor House",
    "state": "Lagos",
    "area": "Ikeja",
    "description": "A sample independent dealership for everyday cars and family vehicles.",
    "rating": 4.8999999999999995,
    "reviews": 26,
    "month": 4.7,
    "monthCount": 5
  },
  {
    "id": 8,
    "name": "Capital Auto Gallery",
    "state": "Abuja FCT",
    "area": "Abuja Municipal (AMAC)",
    "description": "A demonstration showroom featuring city cars and executive vehicles.",
    "rating": 4.6,
    "reviews": 28,
    "month": 4.7,
    "monthCount": 6
  },
  {
    "id": 9,
    "name": "Garden City Motors",
    "state": "Rivers",
    "area": "Obio/Akpor",
    "description": "A sample motor dealer profile in the Port Harcourt area.",
    "rating": 4.699999999999999,
    "reviews": 30,
    "month": 4.7,
    "monthCount": 7
  },
  {
    "id": 10,
    "name": "Coastline Homes",
    "state": "Lagos",
    "area": "Eti-Osa",
    "description": "A sample property agency featuring homes and apartments.",
    "rating": 4.8,
    "reviews": 32,
    "month": 4.7,
    "monthCount": 8
  },
  {
    "id": 11,
    "name": "Capital Living",
    "state": "Abuja FCT",
    "area": "Bwari",
    "description": "A demonstration property profile for residential rentals.",
    "rating": 4.8999999999999995,
    "reviews": 34,
    "month": 4.7,
    "monthCount": 9
  },
  {
    "id": 12,
    "name": "Garden City Spaces",
    "state": "Rivers",
    "area": "Port Harcourt",
    "description": "A sample property profile for urban homes and apartments.",
    "rating": 4.6,
    "reviews": 36,
    "month": 4.7,
    "monthCount": 10
  },
  {
    "id": 13,
    "name": "Greenfield Property Desk",
    "state": "Ogun",
    "area": "Obafemi-Owode",
    "description": "A demonstration property desk featuring land and residential opportunities.",
    "rating": 4.699999999999999,
    "reviews": 38,
    "month": 4.7,
    "monthCount": 11
  },
  {
    "id": 14,
    "name": "Circuit Corner",
    "state": "Lagos",
    "area": "Ikeja",
    "description": "A sample electronics store for work, creativity and everyday connections.",
    "rating": 4.8,
    "reviews": 40,
    "month": 4.7,
    "monthCount": 5
  },
  {
    "id": 15,
    "name": "Pixel & Play",
    "state": "Oyo",
    "area": "Ibadan North",
    "description": "A demo shop for cameras, audio and gaming accessories.",
    "rating": 4.8999999999999995,
    "reviews": 42,
    "month": 4.7,
    "monthCount": 6
  },
  {
    "id": 16,
    "name": "Room & Ritual",
    "state": "Abuja FCT",
    "area": "Abuja Municipal (AMAC)",
    "description": "A sample home store featuring furniture for comfortable everyday living.",
    "rating": 4.6,
    "reviews": 44,
    "month": 4.7,
    "monthCount": 7
  },
  {
    "id": 17,
    "name": "Oak & Loom",
    "state": "Rivers",
    "area": "Obio/Akpor",
    "description": "A demonstration furniture studio for dining and living spaces.",
    "rating": 4.699999999999999,
    "reviews": 46,
    "month": 4.7,
    "monthCount": 8
  },
  {
    "id": 18,
    "name": "Thread Avenue",
    "state": "Enugu",
    "area": "Enugu North",
    "description": "A sample accessories boutique with relaxed everyday style.",
    "rating": 4.8,
    "reviews": 48,
    "month": 4.7,
    "monthCount": 9
  },
  {
    "id": 19,
    "name": "Scent Library",
    "state": "Edo",
    "area": "Oredo",
    "description": "A demonstration fragrance boutique with a small curated selection.",
    "rating": 4.8999999999999995,
    "reviews": 50,
    "month": 4.7,
    "monthCount": 10
  },
  {
    "id": 20,
    "name": "Pantry Basket",
    "state": "Kano",
    "area": "Tarauni",
    "description": "A sample neighbourhood grocery store for pantry essentials.",
    "rating": 4.6,
    "reviews": 52,
    "month": 4.7,
    "monthCount": 11
  }
];
const demoProducts = [
  {
    "id": 9,
    "vendor": 7,
    "name": "Executive automatic sedan",
    "price": 185e5,
    "category": "Cars",
    "condition": "Used",
    "summary": "Automatic · Petrol · 5 seats",
    "details": [
      [
        "Transmission",
        "Automatic"
      ],
      [
        "Fuel",
        "Petrol"
      ],
      [
        "Body style",
        "Sedan"
      ]
    ],
    "description": "A comfortable sedan for everyday commuting, with a spacious cabin and an understated black finish. Sample vehicle listing; specifications and price are illustrative.",
    "priceUnit": "",
    "photo": "./car-sedan.jpg",
    "photoAlt": "Black sedan",
    "stock": true,
    "featured": true
  },
  {
    "id": 1,
    "vendor": 1,
    "name": "Classic Baseball Cap",
    "price": 8500,
    "category": "Fashion",
    "image": "cap",
    "stock": true,
    "condition": "New",
    "summary": "Everyday style · Independent seller"
  },
  {
    "id": 10,
    "vendor": 9,
    "name": "Family SUV · black edition",
    "price": 325e5,
    "category": "Cars",
    "condition": "Used",
    "summary": "Automatic · SUV · Spacious cabin",
    "details": [
      [
        "Transmission",
        "Automatic"
      ],
      [
        "Body style",
        "SUV"
      ],
      [
        "Condition",
        "Pre-owned"
      ]
    ],
    "description": "A practical SUV with room for family trips, weekday errands and weekend plans. The photograph illustrates the category, not a vehicle available to purchase.",
    "priceUnit": "",
    "photo": "./car-suv.jpg",
    "photoAlt": "Black SUV",
    "stock": true,
    "featured": false
  },
  {
    "id": 2,
    "vendor": 2,
    "name": "Everyday Leather Handbag",
    "price": 24e3,
    "category": "Fashion",
    "image": "bag",
    "stock": true,
    "condition": "New",
    "summary": "Everyday style · Independent seller"
  },
  {
    "id": 11,
    "vendor": 8,
    "name": "Compact city hatchback",
    "price": 125e5,
    "category": "Cars",
    "condition": "Used",
    "summary": "Compact · Petrol · City-ready",
    "details": [
      [
        "Fuel",
        "Petrol"
      ],
      [
        "Body style",
        "Hatchback"
      ],
      [
        "Condition",
        "Pre-owned"
      ]
    ],
    "description": "An easy-to-park hatchback with a compact footprint and versatile rear storage. This is a fictional listing for testing vehicle discovery.",
    "priceUnit": "",
    "photo": "./car-hatchback.jpg",
    "photoAlt": "Black hatchback",
    "stock": true,
    "featured": false
  },
  {
    "id": 3,
    "vendor": 3,
    "name": "Urban Classic Sneakers",
    "price": 32e3,
    "category": "Fashion",
    "image": "shoes",
    "stock": true,
    "condition": "New",
    "summary": "Everyday style · Independent seller"
  },
  {
    "id": 12,
    "vendor": 8,
    "name": "Premium executive saloon",
    "price": 58e6,
    "category": "Cars",
    "condition": "Used",
    "summary": "Automatic · Premium cabin",
    "details": [
      [
        "Transmission",
        "Automatic"
      ],
      [
        "Body style",
        "Saloon"
      ],
      [
        "Condition",
        "Pre-owned"
      ]
    ],
    "description": "An executive saloon with a refined cabin and a distinctive exterior. Sample details and price are shown to demonstrate a higher-value vehicle listing.",
    "priceUnit": "",
    "photo": "./car-luxury.jpg",
    "photoAlt": "Luxury black sedan",
    "stock": true,
    "featured": false
  },
  {
    "id": 4,
    "vendor": 4,
    "name": "Daily Glow Skincare Set",
    "price": 18500,
    "category": "Beauty",
    "image": "beauty",
    "stock": true,
    "condition": "New",
    "summary": "Personal care · Everyday essentials"
  },
  {
    "id": 13,
    "vendor": 10,
    "name": "Contemporary detached home",
    "price": 185e6,
    "category": "Real estate",
    "condition": "For sale",
    "summary": "4 bedrooms · Detached · Residential",
    "details": [
      [
        "Bedrooms",
        "4"
      ],
      [
        "Property type",
        "Detached home"
      ],
      [
        "Listing type",
        "For sale"
      ]
    ],
    "description": "A sample four-bedroom home listing with generous living space and a contemporary exterior. The image is an architectural illustration, not a property at the listed location.",
    "priceUnit": "",
    "photo": "./property-house.jpg",
    "photoAlt": "Modern house exterior",
    "stock": true,
    "featured": true
  },
  {
    "id": 5,
    "vendor": 5,
    "name": "Weekend Baseball Cap",
    "price": 6500,
    "category": "Fashion",
    "image": "cap",
    "stock": true,
    "condition": "New",
    "summary": "Everyday style · Independent seller"
  },
  {
    "id": 14,
    "vendor": 11,
    "name": "Bright two-bedroom apartment",
    "price": 48e5,
    "category": "Real estate",
    "condition": "For rent",
    "summary": "2 bedrooms · Apartment · Annual rent",
    "details": [
      [
        "Bedrooms",
        "2"
      ],
      [
        "Property type",
        "Apartment"
      ],
      [
        "Price basis",
        "Per year"
      ]
    ],
    "description": "A light-filled apartment concept with a comfortable living area and room to make it your own. Illustrative rental listing; no property viewing is available.",
    "priceUnit": "year",
    "photo": "./property-apartment.jpg",
    "photoAlt": "Apartment interior",
    "stock": true,
    "featured": false
  },
  {
    "id": 6,
    "vendor": 6,
    "name": "Everyday Crossbody Bag",
    "price": 22e3,
    "category": "Fashion",
    "image": "bag",
    "stock": true,
    "condition": "New",
    "summary": "Everyday style · Independent seller"
  },
  {
    "id": 15,
    "vendor": 12,
    "name": "Modern family residence",
    "price": 98e6,
    "category": "Real estate",
    "condition": "For sale",
    "summary": "3 bedrooms · Residential home",
    "details": [
      [
        "Bedrooms",
        "3"
      ],
      [
        "Property type",
        "House"
      ],
      [
        "Listing type",
        "For sale"
      ]
    ],
    "description": "A sample modern residence with open living spaces and a striking exterior. Photograph, location and specifications are independently illustrative.",
    "priceUnit": "",
    "photo": "./property-modern.jpg",
    "photoAlt": "Modern residential building",
    "stock": true,
    "featured": false
  },
  {
    "id": 7,
    "vendor": 3,
    "name": "Everyday White Trainers",
    "price": 28500,
    "category": "Fashion",
    "image": "shoes",
    "stock": true,
    "condition": "New",
    "summary": "Everyday style · Independent seller"
  },
  {
    "id": 16,
    "vendor": 13,
    "name": "Open land · 600 m² plot",
    "price": 18e6,
    "category": "Real estate",
    "condition": "For sale",
    "summary": "600 m² · Land · Sample plot",
    "details": [
      [
        "Plot size",
        "600 m²"
      ],
      [
        "Property type",
        "Land"
      ],
      [
        "Listing type",
        "For sale"
      ]
    ],
    "description": "A fictional land listing to demonstrate plot size, location and enquiry options. The landscape photo does not depict a surveyed plot or establish ownership or title.",
    "priceUnit": "",
    "photo": "./property-land.jpg",
    "photoAlt": "Open agricultural land",
    "stock": true,
    "featured": false
  },
  {
    "id": 8,
    "vendor": 4,
    "name": "The Morning Essentials",
    "price": 15e3,
    "category": "Beauty",
    "image": "beauty",
    "stock": true,
    "condition": "New",
    "summary": "Personal care · Everyday essentials"
  },
  {
    "id": 17,
    "vendor": 14,
    "name": "Everyday smartphone",
    "price": 245e3,
    "category": "Electronics",
    "condition": "Used",
    "summary": "128 GB · Smartphone",
    "details": [
      [
        "Storage",
        "128 GB"
      ],
      [
        "Condition",
        "Pre-owned"
      ],
      [
        "Category",
        "Mobile phone"
      ]
    ],
    "description": "A sample smartphone listing for everyday calls, photographs and browsing. Brand and exact model will be specified by sellers when live listings are available.",
    "priceUnit": "",
    "photo": "./phone.jpg",
    "photoAlt": "Smartphone",
    "stock": true,
    "featured": false
  },
  {
    "id": 18,
    "vendor": 14,
    "name": "Slim laptop for work & study",
    "price": 625e3,
    "category": "Electronics",
    "condition": "Used",
    "summary": "16 GB memory · 512 GB storage",
    "details": [
      [
        "Memory",
        "16 GB"
      ],
      [
        "Storage",
        "512 GB"
      ],
      [
        "Condition",
        "Pre-owned"
      ]
    ],
    "description": "A portable laptop concept for study, office work and day-to-day productivity. Hardware specifications and asking price are examples.",
    "priceUnit": "",
    "photo": "./laptop.jpg",
    "photoAlt": "Laptop",
    "stock": true,
    "featured": true
  },
  {
    "id": 19,
    "vendor": 14,
    "name": "Over-ear headphones · white",
    "price": 48500,
    "category": "Electronics",
    "condition": "New",
    "summary": "Over-ear · Everyday audio",
    "details": [
      [
        "Style",
        "Over-ear"
      ],
      [
        "Colour",
        "White"
      ],
      [
        "Condition",
        "New"
      ]
    ],
    "description": "Comfortable over-ear headphones for music, podcasts and quiet moments. An illustrative audio-accessory listing.",
    "priceUnit": "",
    "photo": "./headphones.jpg",
    "photoAlt": "White headphones",
    "stock": true,
    "featured": false
  },
  {
    "id": 20,
    "vendor": 15,
    "name": "Digital camera with lens",
    "price": 485e3,
    "category": "Electronics",
    "condition": "Used",
    "summary": "Camera + lens · Photography",
    "details": [
      [
        "Type",
        "Digital camera"
      ],
      [
        "Included",
        "Camera and lens"
      ],
      [
        "Condition",
        "Pre-owned"
      ]
    ],
    "description": "A sample camera-and-lens listing for photographers and content creators. The final kit contents and condition would be confirmed by a live seller.",
    "priceUnit": "",
    "photo": "./camera.jpg",
    "photoAlt": "Digital camera",
    "stock": true,
    "featured": false
  },
  {
    "id": 21,
    "vendor": 15,
    "name": "Gaming headset",
    "price": 38500,
    "category": "Electronics",
    "condition": "New",
    "summary": "Over-ear · Gaming audio",
    "details": [
      [
        "Type",
        "Gaming headset"
      ],
      [
        "Style",
        "Over-ear"
      ],
      [
        "Condition",
        "New"
      ]
    ],
    "description": "An over-ear headset concept for games, calls and home entertainment. Sample product image and price.",
    "priceUnit": "",
    "photo": "./gaming-headset.jpg",
    "photoAlt": "Gaming headset",
    "stock": true,
    "featured": false
  },
  {
    "id": 22,
    "vendor": 16,
    "name": "Soft fabric living-room sofa",
    "price": 42e4,
    "category": "Home & living",
    "condition": "New",
    "summary": "Fabric finish · Living room",
    "details": [
      [
        "Room",
        "Living room"
      ],
      [
        "Finish",
        "Fabric upholstery"
      ],
      [
        "Condition",
        "New"
      ]
    ],
    "description": "A relaxed sofa for a welcoming living space. Upholstery choices, delivery and exact dimensions would be confirmed with a live furniture seller.",
    "priceUnit": "",
    "photo": "./sofa.jpg",
    "photoAlt": "Sofa",
    "stock": true,
    "featured": false
  },
  {
    "id": 23,
    "vendor": 16,
    "name": "Statement accent chair",
    "price": 165e3,
    "category": "Home & living",
    "condition": "New",
    "summary": "Accent seating · Single chair",
    "details": [
      [
        "Type",
        "Accent chair"
      ],
      [
        "Quantity",
        "One chair"
      ],
      [
        "Condition",
        "New"
      ]
    ],
    "description": "A characterful chair to complete a reading corner or living room. Illustrative furniture listing.",
    "priceUnit": "",
    "photo": "./armchair.jpg",
    "photoAlt": "Armchair",
    "stock": true,
    "featured": false
  },
  {
    "id": 24,
    "vendor": 17,
    "name": "Contemporary dining set",
    "price": 685e3,
    "category": "Home & living",
    "condition": "New",
    "summary": "Dining room · Table & chairs",
    "details": [
      [
        "Room",
        "Dining room"
      ],
      [
        "Includes",
        "Table and chairs"
      ],
      [
        "Condition",
        "New"
      ]
    ],
    "description": "A coordinated dining-area concept for shared meals and everyday gatherings. Listed price and exact set contents are samples.",
    "priceUnit": "",
    "photo": "./dining.jpg",
    "photoAlt": "Dining table",
    "stock": true,
    "featured": false
  },
  {
    "id": 25,
    "vendor": 17,
    "name": "Modern lounge sofa",
    "price": 56e4,
    "category": "Home & living",
    "condition": "New",
    "summary": "Lounge seating · Contemporary style",
    "details": [
      [
        "Type",
        "Lounge sofa"
      ],
      [
        "Style",
        "Contemporary"
      ],
      [
        "Condition",
        "New"
      ]
    ],
    "description": "A contemporary sofa with a clean silhouette for an inviting lounge. Sample furniture photo; dimensions and materials are not verified.",
    "priceUnit": "",
    "photo": "./sofa-modern.jpg",
    "photoAlt": "Modern sofa",
    "stock": true,
    "featured": false
  },
  {
    "id": 26,
    "vendor": 3,
    "name": "Colour-block everyday sneakers",
    "price": 42500,
    "category": "Fashion",
    "condition": "New",
    "summary": "Colour-block finish · Casual wear",
    "details": [
      [
        "Style",
        "Casual sneakers"
      ],
      [
        "Fit",
        "Sizes vary"
      ],
      [
        "Condition",
        "New"
      ]
    ],
    "description": "A colourful pair of everyday sneakers to bring a fresh detail to relaxed outfits. Sizes and colour availability shown by a live seller may vary.",
    "priceUnit": "",
    "photo": "./sneakers.jpg",
    "photoAlt": "Colourful sneakers",
    "stock": true,
    "featured": true
  },
  {
    "id": 27,
    "vendor": 2,
    "name": "Neutral everyday handbag",
    "price": 36500,
    "category": "Fashion",
    "condition": "New",
    "summary": "Neutral tone · Everyday accessory",
    "details": [
      [
        "Type",
        "Handbag"
      ],
      [
        "Colour",
        "Neutral"
      ],
      [
        "Condition",
        "New"
      ]
    ],
    "description": "An easy-to-style handbag for weekday errands and weekend plans. This product photo is illustrative.",
    "priceUnit": "",
    "photo": "./bag.jpg",
    "photoAlt": "Beige handbag",
    "stock": true,
    "featured": false
  },
  {
    "id": 28,
    "vendor": 18,
    "name": "Classic black wristwatch",
    "price": 58e3,
    "category": "Fashion",
    "condition": "New",
    "summary": "Black finish · Everyday watch",
    "details": [
      [
        "Type",
        "Wristwatch"
      ],
      [
        "Colour",
        "Black"
      ],
      [
        "Condition",
        "New"
      ]
    ],
    "description": "A simple wristwatch with a versatile black finish. Sample listing; no authenticity or manufacturer warranty is implied.",
    "priceUnit": "",
    "photo": "./watch.jpg",
    "photoAlt": "Black wristwatch",
    "stock": true,
    "featured": false
  },
  {
    "id": 29,
    "vendor": 18,
    "name": "Black low-top sneakers",
    "price": 46500,
    "category": "Fashion",
    "condition": "New",
    "summary": "Low-top style · Black finish",
    "details": [
      [
        "Style",
        "Low-top sneakers"
      ],
      [
        "Colour",
        "Black"
      ],
      [
        "Condition",
        "New"
      ]
    ],
    "description": "A black pair of casual sneakers for everyday styling. Sample image and price, with sizes to be confirmed on a future live listing.",
    "priceUnit": "",
    "photo": "./black-sneakers.jpg",
    "photoAlt": "Black leather sneakers",
    "stock": true,
    "featured": false
  },
  {
    "id": 30,
    "vendor": 19,
    "name": "Everyday fragrance",
    "price": 38500,
    "category": "Beauty",
    "condition": "New",
    "summary": "Fragrance · Personal care",
    "details": [
      [
        "Type",
        "Fragrance"
      ],
      [
        "Condition",
        "New"
      ],
      [
        "Selection",
        "Everyday scent"
      ]
    ],
    "description": "A sample fragrance listing for a daily personal-care collection. Photograph is illustrative and does not establish bottle size or brand authenticity.",
    "priceUnit": "",
    "photo": "./perfume.jpg",
    "photoAlt": "Perfume bottle",
    "stock": true,
    "featured": false
  },
  {
    "id": 31,
    "vendor": 19,
    "name": "Signature fragrance",
    "price": 64500,
    "category": "Beauty",
    "condition": "New",
    "summary": "Fragrance · Gift idea",
    "details": [
      [
        "Type",
        "Fragrance"
      ],
      [
        "Condition",
        "New"
      ],
      [
        "Selection",
        "Signature scent"
      ]
    ],
    "description": "A fragrance gift concept with a distinctive presentation. Sample product and price for browsing tests.",
    "priceUnit": "",
    "photo": "./perfume-gold.jpg",
    "photoAlt": "Gold perfume bottle",
    "stock": true,
    "featured": false
  },
  {
    "id": 32,
    "vendor": 20,
    "name": "Long-grain rice · 5 kg",
    "price": 12500,
    "category": "Food",
    "condition": "New",
    "summary": "5 kg · Pantry staple",
    "details": [
      [
        "Pack size",
        "5 kg"
      ],
      [
        "Type",
        "Long-grain rice"
      ],
      [
        "Category",
        "Pantry"
      ]
    ],
    "description": "A five-kilogram rice listing concept for everyday meal planning. The photograph shows rice grains rather than a specific branded pack.",
    "priceUnit": "",
    "photo": "./rice.jpg",
    "photoAlt": "Rice grains",
    "stock": true,
    "featured": false
  }
];
const demoPhotos = {
  "car-sedan.jpg": {
    "src": "./car-sedan.jpg",
    "label": "Black sedan"
  },
  "car-suv.jpg": {
    "src": "./car-suv.jpg",
    "label": "Black SUV"
  },
  "car-hatchback.jpg": {
    "src": "./car-hatchback.jpg",
    "label": "Black hatchback"
  },
  "car-luxury.jpg": {
    "src": "./car-luxury.jpg",
    "label": "Luxury black sedan"
  },
  "property-house.jpg": {
    "src": "./property-house.jpg",
    "label": "Modern house exterior"
  },
  "property-apartment.jpg": {
    "src": "./property-apartment.jpg",
    "label": "Apartment interior"
  },
  "property-modern.jpg": {
    "src": "./property-modern.jpg",
    "label": "Modern residential building"
  },
  "property-land.jpg": {
    "src": "./property-land.jpg",
    "label": "Open agricultural land"
  },
  "phone.jpg": {
    "src": "./phone.jpg",
    "label": "Smartphone"
  },
  "laptop.jpg": {
    "src": "./laptop.jpg",
    "label": "Laptop"
  },
  "headphones.jpg": {
    "src": "./headphones.jpg",
    "label": "White headphones"
  },
  "camera.jpg": {
    "src": "./camera.jpg",
    "label": "Digital camera"
  },
  "gaming-headset.jpg": {
    "src": "./gaming-headset.jpg",
    "label": "Gaming headset"
  },
  "sofa.jpg": {
    "src": "./sofa.jpg",
    "label": "Sofa"
  },
  "armchair.jpg": {
    "src": "./armchair.jpg",
    "label": "Armchair"
  },
  "dining.jpg": {
    "src": "./dining.jpg",
    "label": "Dining table"
  },
  "sofa-modern.jpg": {
    "src": "./sofa-modern.jpg",
    "label": "Modern sofa"
  },
  "sneakers.jpg": {
    "src": "./sneakers.jpg",
    "label": "Colourful sneakers"
  },
  "bag.jpg": {
    "src": "./bag.jpg",
    "label": "Beige handbag"
  },
  "watch.jpg": {
    "src": "./watch.jpg",
    "label": "Black wristwatch"
  },
  "black-sneakers.jpg": {
    "src": "./black-sneakers.jpg",
    "label": "Black leather sneakers"
  },
  "perfume.jpg": {
    "src": "./perfume.jpg",
    "label": "Perfume bottle"
  },
  "perfume-gold.jpg": {
    "src": "./perfume-gold.jpg",
    "label": "Gold perfume bottle"
  },
  "rice.jpg": {
    "src": "./rice.jpg",
    "label": "Rice grains"
  }
};
demoVendors.forEach((v) => v.country = "NG");
demoProducts.forEach((p) => {
  p.currency = "NGN";
  if (p.category === "Real estate") p.listingType = p.priceUnit ? "rent" : "sale";
});
demoVendors.push({ "id": 40, "country": "GH", "state": "Greater Accra", "area": "Accra", "name": "Akosua · Sample landlord", "rating": 0, "reviews": 0, "description": "Fictional profile for testing local discovery. No live inventory or bookings." });
demoProducts.push({ "id": 40, "vendor": 40, "name": "One-bedroom apartment in Accra", "price": 2800, "currency": "GHS", "category": "Real estate", "priceUnit": "month", "listingType": "rent", "listedBy": "Landlord", "stock": true, "photo": "./property-apartment.jpg", "photoAlt": "Illustrative photo for One-bedroom apartment in Accra", "condition": "For rent", "summary": "Direct landlord · Monthly rent", "description": "Demonstration only. This stock photo does not depict an actual listing at this location. Price and availability are illustrative.", "details": [["Listed by", "Sample landlord"], ["Rent period", "Per month"], ["Availability", "Demo only"]] });
demoVendors.push({ "id": 41, "country": "KE", "state": "Nairobi County", "area": "Nairobi", "name": "Nairobi Living · Sample landlord", "rating": 0, "reviews": 0, "description": "Fictional profile for testing local discovery. No live inventory or bookings." });
demoProducts.push({ "id": 41, "vendor": 41, "name": "Two-bedroom apartment in Nairobi", "price": 65e3, "currency": "KES", "category": "Real estate", "priceUnit": "month", "listingType": "rent", "listedBy": "Landlord", "stock": true, "photo": "./property-apartment.jpg", "photoAlt": "Illustrative photo for Two-bedroom apartment in Nairobi", "condition": "For rent", "summary": "Direct landlord · Monthly rent", "description": "Demonstration only. This stock photo does not depict an actual listing at this location. Price and availability are illustrative.", "details": [["Listed by", "Sample landlord"], ["Rent period", "Per month"], ["Availability", "Demo only"]] });
demoVendors.push({ "id": 42, "country": "ZA", "state": "Western Cape", "area": "Cape Town", "name": "Cape Homes · Sample landlord", "rating": 0, "reviews": 0, "description": "Fictional profile for testing local discovery. No live inventory or bookings." });
demoProducts.push({ "id": 42, "vendor": 42, "name": "Furnished studio in Cape Town", "price": 12500, "currency": "ZAR", "category": "Real estate", "priceUnit": "month", "listingType": "rent", "listedBy": "Landlord", "stock": true, "photo": "./property-modern.jpg", "photoAlt": "Illustrative photo for Furnished studio in Cape Town", "condition": "For rent", "summary": "Direct landlord · Monthly rent", "description": "Demonstration only. This stock photo does not depict an actual listing at this location. Price and availability are illustrative.", "details": [["Listed by", "Sample landlord"], ["Rent period", "Per month"], ["Availability", "Demo only"]] });
demoVendors.push({ "id": 43, "country": "RW", "state": "Kigali", "area": "Gasabo", "name": "Kigali Home · Sample landlord", "rating": 0, "reviews": 0, "description": "Fictional profile for testing local discovery. No live inventory or bookings." });
demoProducts.push({ "id": 43, "vendor": 43, "name": "Bright apartment in Kigali", "price": 6e5, "currency": "RWF", "category": "Real estate", "priceUnit": "month", "listingType": "rent", "listedBy": "Landlord", "stock": true, "photo": "./property-apartment.jpg", "photoAlt": "Illustrative photo for Bright apartment in Kigali", "condition": "For rent", "summary": "Direct landlord · Monthly rent", "description": "Demonstration only. This stock photo does not depict an actual listing at this location. Price and availability are illustrative.", "details": [["Listed by", "Sample landlord"], ["Rent period", "Per month"], ["Availability", "Demo only"]] });
demoVendors.push({ "id": 44, "country": "EG", "state": "Cairo", "area": "New Cairo", "name": "Cairo Finds · Demo", "rating": 0, "reviews": 0, "description": "Fictional profile for testing local discovery. No live inventory or bookings." });
demoProducts.push({ "id": 44, "vendor": 44, "name": "Modern three-seat sofa", "price": 18e3, "currency": "EGP", "category": "Home & living", "priceUnit": "", "listingType": "sale", "listedBy": "Seller", "stock": true, "photo": "./sofa.jpg", "photoAlt": "Illustrative photo for Modern three-seat sofa", "condition": "Sample listing", "summary": "Local sample listing", "description": "Demonstration only. This stock photo does not depict an actual listing at this location. Price and availability are illustrative.", "details": [["Availability", "Demo only"]] });
demoVendors.push({ "id": 45, "country": "MA", "state": "Casablanca-Settat", "area": "Casablanca", "name": "Casablanca Motors · Demo", "rating": 0, "reviews": 0, "description": "Fictional profile for testing local discovery. No live inventory or bookings." });
demoProducts.push({ "id": 45, "vendor": 45, "name": "Automatic family sedan", "price": 165e3, "currency": "MAD", "category": "Cars", "priceUnit": "", "listingType": "sale", "listedBy": "Seller", "stock": true, "photo": "./car-sedan.jpg", "photoAlt": "Illustrative photo for Automatic family sedan", "condition": "Sample listing", "summary": "Local sample listing", "description": "Demonstration only. This stock photo does not depict an actual listing at this location. Price and availability are illustrative.", "details": [["Availability", "Demo only"]] });
demoVendors.push({ "id": 46, "country": "GB", "state": "England", "area": "Manchester", "name": "Alex · Sample landlord", "rating": 0, "reviews": 0, "description": "Fictional profile for testing local discovery. No live inventory or bookings." });
demoProducts.push({ "id": 46, "vendor": 46, "name": "One-bedroom flat in Manchester", "price": 1100, "currency": "GBP", "category": "Real estate", "priceUnit": "month", "listingType": "rent", "listedBy": "Landlord", "stock": true, "photo": "./property-apartment.jpg", "photoAlt": "Illustrative photo for One-bedroom flat in Manchester", "condition": "For rent", "summary": "Direct landlord · Monthly rent", "description": "Demonstration only. This stock photo does not depict an actual listing at this location. Price and availability are illustrative.", "details": [["Listed by", "Sample landlord"], ["Rent period", "Per month"], ["Availability", "Demo only"]] });
demoVendors.push({ "id": 47, "country": "US", "state": "Texas", "area": "Austin", "name": "Jordan · Sample landlord", "rating": 0, "reviews": 0, "description": "Fictional profile for testing local discovery. No live inventory or bookings." });
demoProducts.push({ "id": 47, "vendor": 47, "name": "Two-bedroom apartment in Austin", "price": 1850, "currency": "USD", "category": "Real estate", "priceUnit": "month", "listingType": "rent", "listedBy": "Landlord", "stock": true, "photo": "./property-house.jpg", "photoAlt": "Illustrative photo for Two-bedroom apartment in Austin", "condition": "For rent", "summary": "Direct landlord · Monthly rent", "description": "Demonstration only. This stock photo does not depict an actual listing at this location. Price and availability are illustrative.", "details": [["Listed by", "Sample landlord"], ["Rent period", "Per month"], ["Availability", "Demo only"]] });
demoVendors.push({ "id": 48, "country": "CA", "state": "Ontario", "area": "Toronto", "name": "Maple Tech · Demo", "rating": 0, "reviews": 0, "description": "Fictional profile for testing local discovery. No live inventory or bookings." });
demoProducts.push({ "id": 48, "vendor": 48, "name": "Everyday work laptop", "price": 850, "currency": "CAD", "category": "Electronics", "priceUnit": "", "listingType": "sale", "listedBy": "Seller", "stock": true, "photo": "./laptop.jpg", "photoAlt": "Illustrative photo for Everyday work laptop", "condition": "Sample listing", "summary": "Local sample listing", "description": "Demonstration only. This stock photo does not depict an actual listing at this location. Price and availability are illustrative.", "details": [["Availability", "Demo only"]] });
demoVendors.push({ "id": 49, "country": "AE", "state": "Dubai", "area": "Dubai Marina", "name": "Marina Homes · Sample landlord", "rating": 0, "reviews": 0, "description": "Fictional profile for testing local discovery. No live inventory or bookings." });
demoProducts.push({ "id": 49, "vendor": 49, "name": "Furnished apartment in Dubai", "price": 9500, "currency": "AED", "category": "Real estate", "priceUnit": "month", "listingType": "rent", "listedBy": "Landlord", "stock": true, "photo": "./property-modern.jpg", "photoAlt": "Illustrative photo for Furnished apartment in Dubai", "condition": "For rent", "summary": "Direct landlord · Monthly rent", "description": "Demonstration only. This stock photo does not depict an actual listing at this location. Price and availability are illustrative.", "details": [["Listed by", "Sample landlord"], ["Rent period", "Per month"], ["Availability", "Demo only"]] });
demoVendors.push({ "id": 50, "country": "IN", "state": "Maharashtra", "area": "Mumbai", "name": "Mumbai Style · Demo", "rating": 0, "reviews": 0, "description": "Fictional profile for testing local discovery. No live inventory or bookings." });
demoProducts.push({ "id": 50, "vendor": 50, "name": "Everyday colour-block sneakers", "price": 4500, "currency": "INR", "category": "Fashion", "priceUnit": "", "listingType": "sale", "listedBy": "Seller", "stock": true, "photo": "./sneakers.jpg", "photoAlt": "Illustrative photo for Everyday colour-block sneakers", "condition": "Sample listing", "summary": "Local sample listing", "description": "Demonstration only. This stock photo does not depict an actual listing at this location. Price and availability are illustrative.", "details": [["Availability", "Demo only"]] });
demoVendors.push({ "id": 51, "country": "AU", "state": "Victoria", "area": "Melbourne", "name": "Melbourne Audio · Demo", "rating": 0, "reviews": 0, "description": "Fictional profile for testing local discovery. No live inventory or bookings." });
demoProducts.push({ "id": 51, "vendor": 51, "name": "Wireless over-ear headphones", "price": 180, "currency": "AUD", "category": "Electronics", "priceUnit": "", "listingType": "sale", "listedBy": "Seller", "stock": true, "photo": "./headphones.jpg", "photoAlt": "Illustrative photo for Wireless over-ear headphones", "condition": "Sample listing", "summary": "Local sample listing", "description": "Demonstration only. This stock photo does not depict an actual listing at this location. Price and availability are illustrative.", "details": [["Availability", "Demo only"]] });
demoProducts.filter((p) => p.category === "Food").forEach((p) => p.foodType = "groceries");
demoVendors.push({ "id": 60, "name": "Uyo Home Kitchen", "state": "Akwa Ibom", "area": "Uyo", "description": "Sample local kitchen serving Afang soup and swallow. Fictional vendor for testing; orders are not active.", "country": "NG", "rating": 0, "reviews": 0 });
demoVendors.push({ "id": 61, "name": "Port Harcourt Pepper Pot", "state": "Rivers", "area": "Port Harcourt", "description": "Sample pepper-soup kitchen with goat meat and chicken bowls. Fictional vendor; no live orders.", "country": "NG", "rating": 0, "reviews": 0 });
demoVendors.push({ "id": 62, "name": "Ikeja Lunch Kitchen", "state": "Lagos", "area": "Ikeja", "description": "Sample everyday meals menu: jollof rice, grilled chicken, beans and plantain. Fictional vendor; no live orders.", "country": "NG", "rating": 0, "reviews": 0 });
demoVendors.push({ "id": 63, "name": "Abuja Soup Kitchen", "state": "Abuja FCT", "area": "Abuja Municipal (AMAC)", "description": "Sample local kitchen with soup and swallow meals. Fictional vendor; no live orders.", "country": "NG", "rating": 0, "reviews": 0 });
demoProducts.push({ "id": 60, "vendor": 60, "name": "Afang soup with swallow", "price": 5500, "currency": "NGN", "priceUnit": "plate", "category": "Food", "foodType": "cooked", "stock": true, "condition": "Cooked meal", "photo": "./afang.webp", "photoAlt": "Illustrative Afang soup with swallow", "summary": "One plate · Local kitchen", "description": "Leafy Afang soup with beef, stockfish and a serving of swallow. Sample menu only. Confirm ingredients, portion size, preparation time and pickup or delivery with the kitchen when live ordering becomes available.", "details": [["Food type", "Cooked meal"], ["Portion", "One plate"], ["Collection / delivery", "Confirm with kitchen"], ["Photo", "AI-generated illustration"]] });
demoPhotos["meal-afang"] = { "src": "./afang.webp", "label": "Afang soup with swallow" };
demoProducts.push({ "id": 61, "vendor": 61, "name": "Goat meat pepper soup", "price": 6500, "currency": "NGN", "priceUnit": "bowl", "category": "Food", "foodType": "cooked", "stock": true, "condition": "Cooked meal", "photo": "./goat-pepper.webp", "photoAlt": "Illustrative Goat meat pepper soup", "summary": "One bowl · Local kitchen", "description": "Bone-in goat meat in aromatic pepper broth with scent leaves. Sample menu only. Confirm ingredients, portion size, preparation time and pickup or delivery with the kitchen when live ordering becomes available.", "details": [["Food type", "Cooked meal"], ["Portion", "One bowl"], ["Collection / delivery", "Confirm with kitchen"], ["Photo", "AI-generated illustration"]] });
demoPhotos["meal-goat-pepper"] = { "src": "./goat-pepper.webp", "label": "Goat meat pepper soup" };
demoProducts.push({ "id": 62, "vendor": 61, "name": "Chicken pepper soup", "price": 5e3, "currency": "NGN", "priceUnit": "bowl", "category": "Food", "foodType": "cooked", "stock": true, "condition": "Cooked meal", "photo": "./chicken-pepper.webp", "photoAlt": "Illustrative Chicken pepper soup", "summary": "One bowl · Local kitchen", "description": "Chicken pieces in a warming pepper broth with herbs and spices. Sample menu only. Confirm ingredients, portion size, preparation time and pickup or delivery with the kitchen when live ordering becomes available.", "details": [["Food type", "Cooked meal"], ["Portion", "One bowl"], ["Collection / delivery", "Confirm with kitchen"], ["Photo", "AI-generated illustration"]] });
demoPhotos["meal-chicken-pepper"] = { "src": "./chicken-pepper.webp", "label": "Chicken pepper soup" };
demoProducts.push({ "id": 63, "vendor": 62, "name": "Jollof rice, chicken & plantain", "price": 4500, "currency": "NGN", "priceUnit": "plate", "category": "Food", "foodType": "cooked", "stock": true, "condition": "Cooked meal", "photo": "./jollof.webp", "photoAlt": "Illustrative Jollof rice, chicken & plantain", "summary": "One plate · Local kitchen", "description": "Jollof rice served with grilled chicken and fried ripe plantain. Sample menu only. Confirm ingredients, portion size, preparation time and pickup or delivery with the kitchen when live ordering becomes available.", "details": [["Food type", "Cooked meal"], ["Portion", "One plate"], ["Collection / delivery", "Confirm with kitchen"], ["Photo", "AI-generated illustration"]] });
demoPhotos["meal-jollof"] = { "src": "./jollof.webp", "label": "Jollof rice, chicken & plantain" };
demoProducts.push({ "id": 64, "vendor": 63, "name": "Egusi soup & pounded yam", "price": 5e3, "currency": "NGN", "priceUnit": "plate", "category": "Food", "foodType": "cooked", "stock": true, "condition": "Cooked meal", "photo": "./egusi.webp", "photoAlt": "Illustrative Egusi soup & pounded yam", "summary": "One plate · Local kitchen", "description": "Melon-seed soup with leafy greens and beef, served with pounded yam. Sample menu only. Confirm ingredients, portion size, preparation time and pickup or delivery with the kitchen when live ordering becomes available.", "details": [["Food type", "Cooked meal"], ["Portion", "One plate"], ["Collection / delivery", "Confirm with kitchen"], ["Photo", "AI-generated illustration"]] });
demoPhotos["meal-egusi"] = { "src": "./egusi.webp", "label": "Egusi soup & pounded yam" };
demoProducts.push({ "id": 65, "vendor": 62, "name": "Beans porridge & plantain", "price": 2800, "currency": "NGN", "priceUnit": "plate", "category": "Food", "foodType": "cooked", "stock": true, "condition": "Cooked meal", "photo": "./beans-plantain.webp", "photoAlt": "Illustrative Beans porridge & plantain", "summary": "One plate · Local kitchen", "description": "Soft beans porridge with golden fried ripe plantain. Sample menu only. Confirm ingredients, portion size, preparation time and pickup or delivery with the kitchen when live ordering becomes available.", "details": [["Food type", "Cooked meal"], ["Portion", "One plate"], ["Collection / delivery", "Confirm with kitchen"], ["Photo", "AI-generated illustration"]] });
demoPhotos["meal-beans-plantain"] = { "src": "./beans-plantain.webp", "label": "Beans porridge & plantain" };
demoVendors.forEach((v) => {
  const list = demoProducts.filter((p) => p.vendor === v.id);
  if (list.every((p) => p.category === "Real estate")) return;
  if (list.every((p) => p.category === "Cars")) {
    v.delivery = { mode: "pickup", notes: "Demo: vehicle handover by arrangement." };
    return;
  }
  v.delivery = { mode: "zones", zones: [{ country: v.country || "NG", scope: "area", state: v.state, area: v.area }], notes: "Demo coverage. Delivery fee and timing depend on the destination; confirm with the seller." };
});
demoVendors.find((v) => v.id === 1).delivery = { mode: "zones", zones: [{ country: "NG", scope: "country", state: "", area: "" }], notes: "Demo: nationwide delivery; charges quoted by the seller." };
demoVendors.find((v) => v.id === 2).delivery = { mode: "zones", zones: [{ country: "NG", scope: "region", state: "Lagos", area: "" }], notes: "Demo: delivery throughout Lagos State; charges vary by area." };
demoVendors.find((v) => v.id === 61).delivery.zones.push({ country: "NG", scope: "area", state: "Rivers", area: "Obio/Akpor" });
demoVendors.find((v) => v.id === 62).delivery.zones.push({ country: "NG", scope: "area", state: "Lagos", area: "Alimosho" });
demoProducts.find((p) => p.id === 6).delivery = { mode: "pickup", notes: "Demo example: this item is available for pickup only." };
const rentalDemoInteriors = [{ src: "./living.webp", alt: "Illustrative apartment living room" }, { src: "./bedroom.webp", alt: "Illustrative apartment bedroom" }, { src: "./kitchen.webp", alt: "Illustrative apartment kitchen" }];
demoProducts.filter((p) => p.category === "Real estate" && p.listingType === "rent").forEach((p) => {
  p.category = "Houses for rent";
  p.photos = [{ src: p.photo, alt: p.photoAlt || "Illustrative property overview" }, ...rentalDemoInteriors];
  p.galleryDemo = true;
  p.condition = "For rent";
});
