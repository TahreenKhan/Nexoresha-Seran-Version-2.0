-- NEXORESHA SERAN - SUPABASE DATABASE INITIALIZATION SCHEMA
-- Run this in your Supabase SQL Editor to set up tables, seed data, and Row Level Security.

-- --------------------------------------------------
-- 1. DROP EXISTING TABLES (IF ANY) TO ENSURE CLEAN SLATE
-- --------------------------------------------------
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS collections CASCADE;
DROP TABLE IF EXISTS announcements CASCADE;
DROP TABLE IF EXISTS reviews CASCADE;
DROP TABLE IF EXISTS homepage_content CASCADE;

-- --------------------------------------------------
-- 2. CREATE TABLES WITH CAMELCASE COLUMNS FOR SEAMLESS TS MAPPING
-- --------------------------------------------------

-- Products Table
CREATE TABLE products (
  "id" TEXT PRIMARY KEY,
  "name" TEXT NOT NULL,
  "price" NUMERIC NOT NULL,
  "category" TEXT NOT NULL,
  "stock" INTEGER NOT NULL DEFAULT 15,
  "status" TEXT NOT NULL DEFAULT 'In Stock',
  "badge" TEXT NOT NULL DEFAULT '',
  "description" TEXT NOT NULL DEFAULT '',
  "longDescription" TEXT NOT NULL DEFAULT '',
  "image" TEXT NOT NULL DEFAULT '/signature_perfume.png',
  "topNotes" TEXT NOT NULL DEFAULT '',
  "heartNotes" TEXT NOT NULL DEFAULT '',
  "baseNotes" TEXT NOT NULL DEFAULT '',
  "notes" TEXT[] NOT NULL DEFAULT '{}',
  "sizes" INTEGER[] NOT NULL DEFAULT '{30, 50, 100}',
  "isFeatured" BOOLEAN NOT NULL DEFAULT false,
  "isLatest" BOOLEAN NOT NULL DEFAULT false,
  "bestSeller" BOOLEAN NOT NULL DEFAULT false,
  "isHidden" BOOLEAN NOT NULL DEFAULT false,
  "rating" NUMERIC NOT NULL DEFAULT 5.0,
  "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Collections Table
CREATE TABLE collections (
  "id" TEXT PRIMARY KEY,
  "name" TEXT NOT NULL,
  "filterValue" TEXT NOT NULL,
  "image" TEXT NOT NULL,
  "tagline" TEXT NOT NULL DEFAULT '',
  "description" TEXT NOT NULL DEFAULT '',
  "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Announcements Table
CREATE TABLE announcements (
  "id" TEXT PRIMARY KEY,
  "type" TEXT NOT NULL,
  "message" TEXT NOT NULL,
  "isActive" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Reviews Table
CREATE TABLE reviews (
  "id" TEXT PRIMARY KEY,
  "name" TEXT NOT NULL,
  "rating" INTEGER NOT NULL,
  "text" TEXT NOT NULL,
  "date" TEXT NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'pending',
  "isPinned" BOOLEAN NOT NULL DEFAULT false,
  "review" TEXT,
  "location" TEXT,
  "fragrance" TEXT,
  "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Homepage Content / Settings Table
CREATE TABLE homepage_content (
  "id" TEXT PRIMARY KEY DEFAULT 'main',
  "content" JSONB NOT NULL,
  "updatedAt" TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- --------------------------------------------------
-- 3. SEED DEFAULT DATA
-- --------------------------------------------------

-- Seed Products
INSERT INTO products ("id", "name", "price", "category", "stock", "status", "badge", "description", "longDescription", "image", "topNotes", "heartNotes", "baseNotes", "notes", "sizes", "isFeatured", "isLatest", "bestSeller", "isHidden", "rating") VALUES
('1', 'Oud Imperiale', 12500, 'Oud', 5, 'Low Stock', 'Luxury Pick', 'A majestic scent of rare Cambodian oud, wrapped in rich leather and saffron.', 'Oud Imperiale is a bold, majestic scent that represents the pinnacle of luxury perfumery. Crafted with rare Cambodian oud and paired with spicy saffron, leather, and warm amber, it delivers a commanding presence and an unforgettable trail.', '/oud_perfume.png', 'Saffron, Nutmeg, Lavender', 'Cambodian Oud, Leather, Warm Asphalt', 'Patchouli, Amber, Sandalwood', ARRAY['Oud', 'Oriental', 'Woody'], ARRAY[30, 50, 100], true, false, true, false, 4.9),
('2', 'Seran Mystique', 14000, 'Luxury', 5, 'Low Stock', 'Best Seller', 'The signature identity of Seran. A mysterious blend of fresh citrus and warm sandalwood.', 'Seran Mystique is the signature creation of Nexoresha Seran. A mysterious, complex, and sophisticated perfume that masterfully blends vibrant Italian bergamot with rare Mysore sandalwood, exotic cardamom, and dry vetiver.', '/signature_perfume.png', 'Bergamot, Grapefruit, Cardamom', 'Black Pepper, Vetiver, Cedarwood', 'Mysore Sandalwood, Musk, Ambergris', ARRAY['Citrus', 'Woody', 'Fresh'], ARRAY[30, 50, 100], true, true, true, false, 5.0),
('3', 'Nuit Blanche', 9800, 'Women', 20, 'In Stock', '', 'An intoxicating floral bouquet capturing the sensuality of Parisian nights.', 'Nuit Blanche captures the sparkling energy and velvety depth of a midnight stroll in Paris. Built around a core of precious tuberose and jasmine grandiflorum, it settles into a highly sensual trail of white musk and dark patchouli.', '/women_perfume.png', 'Pear, Neroli, Bergamot', 'Tuberose, Orange Blossom, Jasmine', 'White Musk, Vanilla, Patchouli', ARRAY['Floral', 'Fresh'], ARRAY[30, 50, 100], true, false, false, false, 4.8),
('4', 'L''Homme Sauvage', 10500, 'Men', 5, 'Low Stock', 'New Arrival', 'Bold, rugged elegance. Fresh vetiver and citrus anchored by deep cedarwood.', 'Designed for the modern gentleman, L''Homme Sauvage combines raw masculine power with refined sophistication. Crisp notes of grapefruit and pepper lead into earthy vetiver and are anchored by deep cedarwood and warm benzoin.', '/men_perfume.png', 'Sichuan Pepper, Bergamot, Grapefruit', 'Lavender, Vetiver, Geranium', 'Cedarwood, Patchouli, Benzoin', ARRAY['Fresh', 'Woody', 'Citrus'], ARRAY[30, 50, 100], false, true, true, false, 4.7),
('5', 'Aura d''Or', 16500, 'Luxury', 20, 'In Stock', 'Luxury Pick', 'A warm golden aura of amber and Madagascar vanilla, kissed by damask rose.', 'Aura d''Or envelopes the wearer in a glowing, golden scent cloud. It opens with sweet cinnamon and Damascus rose, melts into rich amber and benzoin, and finishes with a velvety Madagascar vanilla that lingers for over 12 hours.', '/signature_perfume.png', 'Cinnamon, Rose Water, Plum', 'Damask Rose, Amber, Honey', 'Madagascar Vanilla, Benzoin, Tonka Bean', ARRAY['Oriental', 'Floral'], ARRAY[50, 100], true, true, false, false, 4.9),
('6', 'Esprit de Fleur', 8900, 'Unisex', 20, 'In Stock', 'New Arrival', 'A refreshing, sun-drenched breeze of Mediterranean orange blossom and sea salt.', 'Esprit de Fleur captures the light, airy spirit of the Amalfi Coast. Sun-drenched orange blossoms and Sicilian citrus are salted by marine sea breezes, creating a refreshing yet sophisticated unisex fragrance for warm summer afternoons.', '/women_perfume.png', 'Amalfi Lemon, Neroli, Sea Salt', 'Orange Blossom, Jasmine Sambac, Rosemary', 'White Musk, Driftwood, Amber', ARRAY['Floral', 'Citrus', 'Fresh'], ARRAY[30, 50, 100], false, true, false, false, 4.6),
('7', 'Santal de l''Est', 13200, 'Oud', 20, 'In Stock', '', 'An exotic journey through silent spice markets, powered by creamy sandalwood and oud.', 'Santal de l''Est takes inspiration from eastern trading routes. An extremely warm, creamy sandalwood profile is elevated by dark oud wood, cardamom spices, and papyrus, creating a dry, sophisticated, and intellectual scent.', '/oud_perfume.png', 'Cardamom, Cinnamon, Coriander', 'Papyrus, Cedarwood, Iris', 'Sandalwood, Oud, Leather, Amber', ARRAY['Woody', 'Oriental'], ARRAY[30, 50, 100], false, false, false, false, 4.8),
('8', 'Jardin Rose', 11200, 'Women', 20, 'In Stock', 'New Arrival', 'A morning stroll in a blooming rose garden, fresh, modern, and vibrant.', 'Jardin Rose redefines the classic rose fragrance. It presents a modern, fresh rose petal profile, sweetened with juicy lychee, brightened with bergamot, and resting on a clean bed of white musk and cedarwood.', '/women_perfume.png', 'Bergamot, Lychee, Rhubarb', 'Damask Rose, Peony, Petalia', 'Musk, Cashmeran, Cedarwood', ARRAY['Floral', 'Citrus'], ARRAY[30, 50, 100], false, true, false, false, 4.7);

-- Seed Collections
INSERT INTO collections ("id", "name", "filterValue", "image", "tagline", "description") VALUES
('c1', 'Men''s Collection', 'Men', '/men_perfume.png', 'Distinctive, raw sophistication', 'Designed for the modern gentleman, blending raw masculine power with refined sophistication. Earthy vetiver, warm cedarwood, and crisp citrus notes.'),
('c2', 'Women''s Collection', 'Women', '/women_perfume.png', 'Delicate floral and rich amber trails', 'Intoxicating floral bouquets capturing the sensuality of Parisian nights. Built around core notes of precious tuberose, jasmine grandiflorum, and white musk.'),
('c3', 'Unisex Collection', 'Unisex', '/signature_perfume.png', 'Universal sensory balance', 'Harmonious blends suitable for any presence. A refreshing Mediterranean breeze mixed with sun-drenched orange blossoms and sea salt.'),
('c4', 'Oud Collection', 'Oud', '/oud_perfume.png', 'Royal middle-eastern liquid gold', 'A majestic scent of rare Cambodian oud wrapped in rich leather and saffron. Pairings of spicy saffron, lavender, and warm amber.'),
('c5', 'Luxury Collection', 'Luxury', '/signature_perfume.png', 'Highly concentrated artistic blends', 'Vibrant Italian bergamot, Mysore sandalwood, exotic cardamom, and dry vetiver. Highly concentrated artistic creations representing pure olfactory art.');

-- Seed Announcements
INSERT INTO announcements ("id", "type", "message", "isActive") VALUES
('a1', 'New Launch', 'Introducing Aura d''Or: A warm golden aura of Madagascar Vanilla and Damask Rose. Experience it now.', true),
('a2', 'Exclusive Collection', 'The Royal Oud Collection: Handcrafted with rare Cambodian Oud wood. Extremely limited quantities.', true);

-- Seed Reviews
INSERT INTO reviews ("id", "name", "rating", "text", "date", "status", "isPinned") VALUES
('r1', 'Aria Montgomery', 5, 'Seran Mystique has become my absolute signature. It lasts over 12 hours on my skin and I get compliments constantly. It feels so premium and distinct.', '2026-05-12', 'approved', true),
('r2', 'Marcus Sterling', 5, 'The Cambodian oud in Oud Imperiale is warm, rich, and sophisticated. Highly recommend for evening events. It has a beautiful depth that generic scents cannot match.', '2026-06-02', 'approved', false),
('r3', 'Elena Rostova', 4, 'A gorgeous, soft floral scent with a rich dry down. The packaging and bottle are pure art. Truly fits a luxury lifestyle.', '2026-06-15', 'approved', false);

-- Seed Homepage Content
INSERT INTO homepage_content ("id", "content") VALUES
('main', '{
  "brandStory": {
    "title": "THE LEGEND OF NEXORESHA SERAN",
    "subtitle": "Crafting liquid emotions since 2012",
    "description": "Born in the historic alleys of Paris, Nexoresha Seran was founded with a singular, uncompromising vision: to create perfumes that transcend time. We source rare, natural raw materials worldwide—from Cambodian Oud wood to Bulgarian damask rose essences. Each bottle is a hand-crafted work of art, designed to define presence, elegance, and identity.",
    "mainQuote": "A fragrance is the most intense form of memory. It is the unspoken signature of your presence.",
    "author": "Nexoresha Seran, Founder",
    "image1": "/signature_perfume.png",
    "image2": "/oud_perfume.png"
  },
  "whyChoose": {
    "tagline": "THE SERAN DIFFERENCE",
    "title": "Why Choose Seran",
    "description": "Crafting presence and luxury through rigorous artisanal standards.",
    "cards": [
      {
        "title": "Premium Ingredients",
        "description": "We source rare, natural raw materials worldwide—from Cambodian Oud wood to Bulgarian damask rose essences."
      },
      {
        "title": "Long Lasting Performance",
        "description": "With high oil concentrations (Extrait de Parfum), our scents linger elegantly on skin for over 12 hours."
      },
      {
        "title": "Luxury Packaging",
        "description": "Each bottle rests inside a hand-crafted soft-linen box lined with silk fabric, secured by wax seals."
      },
      {
        "title": "Worldwide Delivery",
        "description": "Our secure temperature-controlled white-glove shipping delivers your fragrances anywhere globally."
      }
    ]
  },
  "reviewsHeader": {
    "tagline": "TESTIMONIALS",
    "title": "What Our Customers Say",
    "description": "Read authentic reviews from our distinguished collectors around the globe."
  },
  "contactInfo": {
    "phone": "+33 1 42 68 53 00 (Immediate replies)",
    "email": "concierge@nexoreshaseran.com",
    "address": "Nexoresha Seran Flagship, 12 Rue de la Paix, Paris, France 75002",
    "hours": "Monday – Saturday: 10:00 AM – 8:00 PM CET | Sunday: Closed / Appointments Only"
  },
  "footerContent": {
    "aboutText": "A premium, luxury fragrance boutique focused on designing signature oud collections and bespoke perfumes that define presence, elegance, and identity."
  },
  "socialMedia": {
    "whatsappUrl": "https://wa.me/33142685300",
    "whatsappEnabled": true,
    "instagramUrl": "https://instagram.com/nexoreshaseran",
    "instagramEnabled": true,
    "youtubeUrl": "https://youtube.com/c/nexoreshaseran",
    "youtubeEnabled": true
  }
}'::jsonb);

-- --------------------------------------------------
-- 4. ENABLE ROW LEVEL SECURITY (RLS) FOR ALL TABLES
-- --------------------------------------------------
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE homepage_content ENABLE ROW LEVEL SECURITY;

-- --------------------------------------------------
-- 5. CREATE RLS POLICIES FOR SELECT & MUTATIONS
-- --------------------------------------------------

-- Products Policies
CREATE POLICY "Allow public read access" ON products FOR SELECT USING (true);
CREATE POLICY "Allow auth admin all mutations" ON products FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Collections Policies
CREATE POLICY "Allow public read access" ON collections FOR SELECT USING (true);
CREATE POLICY "Allow auth admin all mutations" ON collections FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Announcements Policies
CREATE POLICY "Allow public read access" ON announcements FOR SELECT USING (true);
CREATE POLICY "Allow auth admin all mutations" ON announcements FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Reviews Policies
CREATE POLICY "Allow public read access" ON reviews FOR SELECT USING (true);
CREATE POLICY "Allow public insert reviews" ON reviews FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow auth admin all mutations" ON reviews FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Homepage Content Policies
CREATE POLICY "Allow public read access" ON homepage_content FOR SELECT USING (true);
CREATE POLICY "Allow auth admin all mutations" ON homepage_content FOR ALL TO authenticated USING (true) WITH CHECK (true);
