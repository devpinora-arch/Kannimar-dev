-- ==============================================================================
-- KANNIMAR AGRO PROCESSING - INITIAL CATALOGUE SEED
-- Migration: 002_seed_initial_catalogue.sql
-- Non-destructive: Uses ON CONFLICT DO NOTHING to preserve any existing records
-- ==============================================================================

-- 1. Insert Categories
INSERT INTO categories (id, slug, name, tagline, description, icon, hero_image, display_order, is_active)
VALUES
  ('leafy-cruciferous-greens', 'leafy-cruciferous-greens', 'Farm-Fresh Botanical Greens', 'Nutrient-Dense Dehydrated Leaves', 'Premium farm-sourced moringa, spinach, curry, and coriander leaves dehydrated under controlled hygiene conditions.', 'Leaf', '/products/greens-hero.jpg', 1, true),
  ('root-vegetable-powders', 'root-vegetable-powders', 'Earthy Nutrient-Rich Bases', 'Vibrant Root Nutrition & Color', 'Pure dehydrated beetroot, carrot, and sweet potato powders ground to standardized mesh sizes.', 'Carrot', '/products/roots-hero.jpg', 2, true),
  ('flavor-aromatic-powders', 'flavor-aromatic-powders', 'Culinary Foundation Powders', 'Pungent Aromatic Essentials', 'Dehydrated red onion, white onion, and garlic powders engineered for instant solubility and culinary punch.', 'Flame', '/products/aromatics-hero.jpg', 3, true),
  ('fruit-vegetable-powders', 'fruit-vegetable-powders', 'Vibrant Fruit & Garden Powders', 'Natural Color & Acidic Notes', 'Tomato and green chili powders capturing natural color profiles and intense organic aroma.', 'Apple', '/products/fruits-hero.jpg', 4, true),
  ('spices-culinary-herbs', 'spices-culinary-herbs', 'Pure Single-Origin Spices & Herbs', 'Aromatic Export-Grade Spices', 'Sun-cured turmeric, coriander seed, cumin, and fenugreek processed to exacting purity thresholds.', 'Sparkles', '/products/spices-hero.jpg', 5, true)
ON CONFLICT (id) DO NOTHING;

-- 2. Insert Core Products
INSERT INTO products (id, slug, name, botanical_name, category_id, short_description, full_description, form, applications, certifications, shelf_life, storage, specifications, is_active, display_order)
VALUES
  ('moringa-leaf-powder', 'moringa-leaf-powder', 'Moringa Leaf Powder', 'Moringa oleifera', 'leafy-cruciferous-greens', 'Fine green botanical powder dried at low temperatures to lock in vitamin C, calcium, and chlorophyll.', 'Sourced directly from certified agricultural clusters across Southern India, our moringa leaves undergo rigorous washing and ambient-controlled dehydration.', 'Fine Powder (80-100 Mesh)', '["Nutraceutical capsules", "Functional beverages", "Dietary supplements"]'::jsonb, '["FSSAI", "ISO 22000", "HACCP"]'::jsonb, '24 Months', 'Store in airtight containers in a cool, dark room below 25°C.', '{"Moisture": "< 7.0%", "Purity": "100% Pure"}'::jsonb, true, 1),
  ('spinach-leaf-powder', 'spinach-leaf-powder', 'Spinach Leaf Powder', 'Spinacia oleracea', 'leafy-cruciferous-greens', 'Deep green botanical powder offering natural coloring and concentrated dietary iron.', 'Cleaned spinach leaves dehydrated to preserve chlorophyll richness and micronutrient composition.', 'Fine Powder (80 Mesh)', '["Extruded pasta", "Bakery goods", "Infant formulations"]'::jsonb, '["FSSAI", "ISO 22000"]'::jsonb, '24 Months', 'Store in moisture-proof packaging away from light.', '{"Moisture": "< 6.5%", "Color": "Characteristic Green"}'::jsonb, true, 2),
  ('beetroot-powder', 'beetroot-powder', 'Beetroot Powder', 'Beta vulgaris', 'root-vegetable-powders', 'Deep crimson earthy powder used widely as a natural clean-label colorant and nitrate supplement.', 'Select table beets washed, peeled, sliced, and dehydrated under low thermal stress.', 'Fine Powder (100 Mesh)', '["Pre-workout formulas", "Plant-based meats", "Beverage blends"]'::jsonb, '["FSSAI", "ISO 22000", "HACCP"]'::jsonb, '24 Months', 'Cool, dry storage below 20°C to prevent caking.', '{"Betanin": "High Content", "Moisture": "< 6.0%"}'::jsonb, true, 3),
  ('garlic-powder', 'garlic-powder', 'Garlic Powder', 'Allium sativum', 'flavor-aromatic-powders', 'Sharp, pungent dehydrated garlic powder delivering immediate savory depth.', 'Peeled garlic cloves dehydrated and milled to standardized granule size without irradiation.', 'Free-Flowing Powder (60-80 Mesh)', '["Seasoning blends", "Snack coatings", "Processed meats"]'::jsonb, '["FSSAI", "ISO 22000"]'::jsonb, '24 Months', 'Strictly sealed container with desiccant.', '{"Allicin Potential": "Standardized", "Moisture": "< 5.5%"}'::jsonb, true, 4),
  ('turmeric-powder', 'turmeric-powder', 'Curcumin-Rich Turmeric Powder', 'Curcuma longa', 'spices-culinary-herbs', 'Golden-yellow aromatic spice powder with verified high curcumin content.', 'Harvested finger rhizomes steam-cured and slow-milled to preserve essential aromatic oils.', 'Fine Powder (100 Mesh)', '["Curry blends", "Golden milk premixes", "Pharma extraction"]'::jsonb, '["FSSAI", "ISO 22000", "HACCP", "APEDA"]'::jsonb, '24 Months', 'Cool and dry place protected from direct sunlight.', '{"Curcumin": "> 3.5%", "Moisture": "< 8.0%"}'::jsonb, true, 5)
ON CONFLICT (id) DO NOTHING;

