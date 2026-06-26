import { MenuItem, CustomIngredient, Review } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // --- THERAPEUTIC JUICES (120 INR) ---
  {
    id: 'ther-red-beet',
    name: 'Red Beet Therapeutic Juice',
    description: 'An oxygenating tonic crafted with earthy red beets, organic carrots, juicy tomatoes, fresh mint, zesty lime, and raw forest honey.',
    price: 120,
    category: 'therapeutic',
    tags: ['Oxidant Rich', 'Blood Flow', 'Detox'],
    calories: 145,
    color: '#9E1B32', // Deep Beet Red
    ingredients: ['Beetroot', 'Carrot', 'Tomato', 'Mint', 'Lime', 'Honey', 'Orange'],
    isPopular: true
  },
  {
    id: 'ther-pome-7-star',
    name: 'Pome 7 Star',
    description: 'A powerful cardiovascular and immunity champion combining pomegranate, sour amla, wild ginger, sweet apples, organic carrots, and high-fiber dates syrup.',
    price: 120,
    category: 'therapeutic',
    tags: ['Heart Health', 'Vitamin C Blast', 'Anti-Aging'],
    calories: 165,
    color: '#D2143A', // Rich Pomegranate Red
    ingredients: ['Pomegranate', 'Amla', 'Ginger', 'Apple', 'Carrot', 'Dates Syrup', 'Lime']
  },
  {
    id: 'ther-turmeric-tonic',
    name: 'Turmeric Tonic',
    description: 'An anti-inflammatory goldmine blending cold-pressed carrot juice, sunshine oranges, punchy ginger, fresh lime, and active raw turmeric root.',
    price: 120,
    category: 'therapeutic',
    tags: ['Anti-Inflammatory', 'Joint Care', 'Immunity'],
    calories: 110,
    color: '#FF9F1C', // Golden Orange
    ingredients: ['Carrot', 'Orange', 'Ginger', 'Lime', 'Turmeric Root'],
    isPopular: true
  },
  {
    id: 'ther-moringa-booster',
    name: 'Moringa Booster',
    description: 'A nutritional powerhouse crafted with premium micro-milled organic Moringa leaf powder, sweet tropical pineapple, crunchy apples, cooling mint, and warming ginger.',
    price: 120,
    category: 'therapeutic',
    tags: ['Superfood Green', 'Alkalizing', 'Bone Strength'],
    calories: 95,
    color: '#2D6A4F', // Deep Green
    ingredients: ['Moringa Leaf Powder', 'Pineapple', 'Apple', 'Mint', 'Ginger']
  },
  {
    id: 'ther-detoxifier',
    name: 'The Detoxifier',
    description: 'Flush out heavy toxins with a sharp, cleansing press of beetroots, sweet carrots, alkaline lemon, sour gooseberry (amla), spicy ginger, and juicy apples.',
    price: 120,
    category: 'therapeutic',
    tags: ['Liver Cleanse', 'Digestion', 'Glowing Skin'],
    calories: 125,
    color: '#7D1C34', // Reddish Plum
    ingredients: ['Beetroot', 'Carrot', 'Lemon', 'Amla', 'Ginger', 'Apple']
  },
  {
    id: 'ther-green-wake-up',
    name: 'Green Wake Up',
    description: 'An ultimate morning hydrator loaded with crisp green apples, cooling cucumbers, mineral-rich beetroot, high-acid lemon, and awakening ginger.',
    price: 120,
    category: 'therapeutic',
    tags: ['Metabolism Boost', 'Hydration', 'Clean Energy'],
    calories: 88,
    color: '#556B2F', // Olive Green
    ingredients: ['Green Apple', 'Cucumber', 'Beetroot', 'Lemon', 'Ginger']
  },

  // --- PURPOSEFUL JUICES (120 INR) ---
  {
    id: 'purp-ginger-magic',
    name: 'Ginger Magic',
    description: 'Soothe your digestive system with sweet red apples, fresh-harvested carrots, intense warming ginger, high-acid lime, and standard raw honey.',
    price: 120,
    category: 'purposeful',
    tags: ['Digestion', 'Throat Relief', 'Nausea Defense'],
    calories: 130,
    color: '#E0A96D', // Ginger Amber
    ingredients: ['Apple', 'Carrot', 'Ginger', 'Lime', 'Honey']
  },
  {
    id: 'purp-immune-booster',
    name: 'Immune Booster',
    description: 'A vibrant shields-up tonic made from cold-pressed oranges, organic carrots, digestive ginger, lime, and raw active yellow turmeric.',
    price: 120,
    category: 'purposeful',
    tags: ['Cold & Flu Shield', 'Antibacterial', 'Zinc Absorber'],
    calories: 115,
    color: '#FF6F59', // Sunset Coral
    ingredients: ['Orange', 'Carrot', 'Ginger', 'Lime', 'Raw Turmeric'],
    isPopular: true
  },
  {
    id: 'purp-green-detox',
    name: 'Green Detox Sip',
    description: 'Pure cellular rejuvenation featuring tender spinach leaves, green apple, vitamin-dense amla, crisp cucumber, ginger, cooling garden mint, and holy basil leaves.',
    price: 120,
    category: 'purposeful',
    tags: ['pH Balancer', 'Cell Cleansing', 'Breath Fresh'],
    calories: 78,
    color: '#1B4332', // Rich Jungle Green
    ingredients: ['Spinach', 'Green Apple', 'Amla', 'Cucumber', 'Ginger', 'Mint', 'Basil Leaf'],
    isNew: true
  },
  {
    id: 'purp-eye-vision',
    name: 'Eye Vision Elixir',
    description: 'An abundance of beta-carotene and lutein featuring sweet carrots, citric oranges, raw turmeric root, ginger, and lemon.',
    price: 120,
    category: 'purposeful',
    tags: ['Beta-Carotene', 'Retinal Health', 'Bright Eyes'],
    calories: 118,
    color: '#FFA62B', // Vivid Orange
    ingredients: ['Carrot', 'Orange', 'Turmeric', 'Ginger', 'Lemon']
  },
  {
    id: 'purp-bones-builder',
    name: 'Bones Builder',
    description: 'Mineralize your skeletal frame with high-calcium celery stalks, carrots, chlorophyll-rich garden parsley, lime, and tart green apples.',
    price: 120,
    category: 'purposeful',
    tags: ['Calcium Plus', 'Alkaline Minerals', 'Joint Flexibility'],
    calories: 82,
    color: '#70E000', // Neon Lime Green
    ingredients: ['Celery', 'Carrot', 'Parsley', 'Lime', 'Green Apple']
  },

  // --- AVOCADO COMBINATIONS (200 INR) ---
  {
    id: 'avo-banana',
    name: 'Avocado Banana Bliss',
    description: 'A wonderfully rich, creamy blend of buttery Hass avocados, sweet ripe bananas, high-calcium almond milk, dates, soaked cashews, and raw almonds.',
    price: 200,
    category: 'avocado',
    tags: ['Creamy Energy', 'Healthy Fats', 'Meal Replacement'],
    calories: 380,
    color: '#A7C957', // Light Avocado Green
    ingredients: ['Avocado', 'Banana', 'Almond Milk', 'Dates', 'Cashews', 'Almonds'],
    isPopular: true
  },
  {
    id: 'avo-mango',
    name: 'Avocado Mango Sunshine',
    description: 'Premium tropical fusion bringing together velvety avocados, sweet golden mango pulp, organic almond milk, rich dates, and premium raw nuts.',
    price: 200,
    category: 'avocado',
    tags: ['Rich & Fruity', 'Skin Health', 'Omega 3s'],
    calories: 360,
    color: '#E2C044', // Avocado Yellow-Green
    ingredients: ['Avocado', 'Mango', 'Almond Milk', 'Dates', 'Cashews', 'Almonds']
  },
  {
    id: 'avo-spinach',
    name: 'Avocado Spinach Supergreen',
    description: 'An absolute nutrient powerhouse. Fresh baby spinach whipped with avocado, organic almond milk, raw sweet dates, cashews, and almonds.',
    price: 200,
    category: 'avocado',
    tags: ['Low Glycemic', 'Super Fiber', 'Deep Nourish'],
    calories: 310,
    color: '#386641', // Forest Green Cream
    ingredients: ['Avocado', 'Spinach', 'Almond Milk', 'Dates', 'Cashews', 'Almonds']
  },

  // --- DRAGON FRUIT COMBINATIONS (200 INR) ---
  {
    id: 'dragon-banana',
    name: 'Dragon Banana Blast',
    description: 'Electric pink superfruit goodness. Bright dragon fruit blended with sweet organic bananas, organic almond milk, fiber-rich dates, cashews, and sliced almonds.',
    price: 200,
    category: 'dragonfruit',
    tags: ['Antioxidant Bomb', 'Visual Treat', 'Heart Vitality'],
    calories: 340,
    color: '#EC4899', // Hot Pink
    ingredients: ['Dragon Fruit', 'Banana', 'Almond Milk', 'Dates', 'Cashews', 'Almonds'],
    isPopular: true
  },
  {
    id: 'dragon-mango',
    name: 'Dragon Mango Sunset',
    description: 'Fruity paradise in a cup. Vibrant red dragon fruit pieces and ripe mango chunks blended smooth with nutrient-dense nuts, dates, and almond milk.',
    price: 200,
    category: 'dragonfruit',
    tags: ['Summer Vibe', 'Fibre Packed', 'Immune Glow'],
    calories: 350,
    color: '#F43F5E', // Rose-Orange Sunset
    ingredients: ['Dragon Fruit', 'Mango', 'Almond Milk', 'Dates', 'Cashews', 'Almonds']
  },
  {
    id: 'dragon-spinach',
    name: 'Dragon Spinach Cleanse',
    description: 'Unlikely but phenomenally healthy. Anti-inflammatory dragon fruit, tender leaves of organic baby spinach, almond milk, almonds, cashews, and dates.',
    price: 200,
    category: 'dragonfruit',
    tags: ['Iron Booster', 'Unique Blend', 'Prebiotic Rich'],
    calories: 295,
    color: '#8B5CF6', // Magenta Violet
    ingredients: ['Dragon Fruit', 'Spinach', 'Almond Milk', 'Dates', 'Cashews', 'Almonds']
  },

  // --- FLAVORFUL 'N' REFRESHING JUICES (120 INR) ---
  {
    id: 'ref-kiwi-mixed',
    name: 'Kiwi Health Mixed Fruit',
    description: 'A sharp, delightful cocktail of tangy kiwi fruit, sweet beets, royal pomegranate, organic apples, lime, and honey.',
    price: 120,
    category: 'refreshing',
    tags: ['Tangy Sweet', 'Rejuvenating', 'Digestive Aid'],
    calories: 140,
    color: '#C3F30A', // Kiwi Lime Green
    ingredients: ['Kiwi', 'Beetroot', 'Pomegranate', 'Apple', 'Lime', 'Honey']
  },
  {
    id: 'ref-watermelon-cool',
    name: 'Watermelon Cool',
    description: 'The ultimate summer thirst-quencher. Fresh cold-pressed watermelon, crushing garden mint, lime, and hydrating swollen chia seeds.',
    price: 120,
    category: 'refreshing',
    tags: ['Electrolyte Rich', 'Hydration Base', 'Low Calorie'],
    calories: 85,
    color: '#FF4D6D', // Watermelon Pink-Red
    ingredients: ['Watermelon', 'Mint', 'Lime', 'Chia Seeds'],
    isPopular: true
  },
  {
    id: 'ref-apple-lemonade',
    name: 'Apple Lemonade Classic',
    description: 'Warm, spicy, and tart. Crisp cold-pressed apple juice mixed with zesty lemons, cooling mint leaves, ginger juice, and forest honey.',
    price: 120,
    category: 'refreshing',
    tags: ['Sore Throat relief', 'Spiced Tart', 'Daily Reset'],
    calories: 110,
    color: '#FFF275', // Light Yellow Gold
    ingredients: ['Apple', 'Lemon', 'Mint', 'Ginger', 'Honey']
  },

  // --- SUGARCANE VARIETIES (70 - 90 INR) ---
  {
    id: 'cane-pure',
    name: 'Pure Sugarcane Juice',
    description: '100% natural, freshly-pressed sugarcane juice. Raw, cooling, and instant glycemic refueling without preservatives.',
    price: 70,
    category: 'sugarcane',
    tags: ['Instant Energy', 'Raw & Wild', 'Natural Hydration'],
    calories: 120,
    color: '#E2F1AF', // Pale Greenish Yellow
    ingredients: ['Sugarcane Juice'],
    isPopular: true
  },
  {
    id: 'cane-basil',
    name: 'Basil Seed Special Cane',
    description: 'Fresh sugarcane juice infused with plump, cooling sweet basil seeds (Sabja) that act as an exceptional natural internal coolant.',
    price: 90,
    category: 'sugarcane',
    tags: ['Body Coolant', 'Fiber Loaded', 'Unique Textures'],
    calories: 142,
    color: '#CBD393', // Greenish Seed Spec
    ingredients: ['Sugarcane Juice', 'Basil Seeds (Sabja)', 'Lemon'],
    isNew: true
  },
  {
    id: 'cane-spicy',
    name: 'Spicy Cane Kick',
    description: 'Refreshing cold sugarcane juice activated with green chilies, ginger juice, black salt, mint, and fresh key lime juice.',
    price: 70,
    category: 'sugarcane',
    tags: ['Sweet & Spicy', 'Metabolism Fuel', 'Digestive Kick'],
    calories: 128,
    color: '#E4F5B0', // Light Cane Green
    ingredients: ['Sugarcane Juice', 'Ginger', 'Green Chili', 'Lemon', 'Mint', 'Black Salt']
  },

  // --- WELLNESS TEA & COFFEE (70 - 100 INR) ---
  {
    id: 'hot-moringa-hibiscus',
    name: 'Moringa Hibiscus Herbal Tea',
    description: 'A floral, deeply soothing, caffeine-free infusion of premium moringa leaves, tangy red hibiscus petals, and warming organic spices.',
    price: 70,
    category: 'wellness-tea',
    tags: ['Antioxidant', 'Calming', 'Caffeine Free'],
    calories: 10,
    color: '#9E2A2B', // Deep Amber Pink
    ingredients: ['Moringa Powder', 'Hibiscus Petals', 'Cinnamon', 'Lemon Juice']
  },
  {
    id: 'hot-nutree-latte',
    name: 'Nutree Sip Signature Latte',
    description: 'Artisanal single-origin espresso pulled over house-made creamy almond and coconut milk, lightly sweetened with pure coconut nectar.',
    price: 100,
    category: 'coffee',
    tags: ['Vegan Latte', 'Smooth Energy', 'No Dairy'],
    calories: 140,
    color: '#5C3D2E', // Latte Brown
    ingredients: ['Single-Origin Espresso', 'Almond Milk', 'Coconut Milk', 'Coconut Nectar'],
    isPopular: true
  },

  // --- KIDS SPECIAL (100 INR) ---
  {
    id: 'kids-magical-mango',
    name: 'Magical Mango Blast',
    description: 'A kid-friendly cream smoothie bursting with sweet alphonso mango, organic bananas, creamy cashew paste, and coconut milk.',
    price: 100,
    category: 'kids',
    tags: ['Kids Approved', 'Yummy Creamy', 'Vitamin A Boost'],
    calories: 220,
    color: '#FFB703', // Bright Mango Yellow
    ingredients: ['Alphonso Mango', 'Banana', 'Cashew Paste', 'Coconut Milk']
  },

  // --- ALL DAY BREAKFAST COMBO (120 INR) ---
  {
    id: 'bf-dosa-combo',
    name: 'Protein-Powered Dosa Combo',
    description: 'Crisp, golden hand-fermented dosas served alongside fresh seasonal fruit cuts, high-protein organic Egg or Chenna/Tofu, and a 200ml cold-pressed wellness juice of your choice.',
    price: 120,
    category: 'breakfast',
    tags: ['All-Day Fuel', 'Probiotics', 'Balanced Meal'],
    calories: 450,
    color: '#E9C46A', // Warm golden brown
    ingredients: ['Golden Fermented Dosa', 'Seasonal Fruits', 'Egg / Tofu Scramble', '200ml Cold-Pressed Juice'],
    isPopular: true
  },
  {
    id: 'bf-salad-combo',
    name: 'Vibrant Green Salad Combo',
    description: 'A fully organic bed of crisp leafy greens, field cucumbers, heirloom tomatoes, and sprouts. Served with custom seasonal fruit cups, vegan Tofu or boiled egg, and a fresh 200ml health juice.',
    price: 120,
    category: 'breakfast',
    tags: ['Low Carb', 'Max Fiber', 'High Protein'],
    calories: 320,
    color: '#4F772D', // Garden green
    ingredients: ['Leafy Greens & Sprouts', 'Seasonal Fruits', 'Chenna / Tofu', '200ml Green Juice'],
    isNew: true
  }
];

export const CUSTOM_INGREDIENTS: CustomIngredient[] = [
  // BASES
  {
    id: 'base-coconut',
    name: 'Fresh Coconut Water',
    category: 'base',
    color: '#E0F2FE', // Hydrating translucent blue-white
    calories: 45,
    vitaminC: 15,
    protein: 1,
    energy: 60,
    detox: 90,
    price: 40,
    benefit: 'Packed with essential electrolytes (potassium) for natural cellular rehydration.'
  },
  {
    id: 'base-almond',
    name: 'House-Pressed Almond Milk',
    category: 'base',
    color: '#FDF6E2', // Rich creamy warm white
    calories: 80,
    vitaminC: 5,
    protein: 3,
    energy: 75,
    detox: 45,
    price: 50,
    benefit: 'Rich in vitamin E, healthy fats, and low in sugars for sustained steady fuel.'
  },
  {
    id: 'base-orange',
    name: 'Citrus Orange Squeeze',
    category: 'base',
    color: '#FFB067', // Citrus orange translucent
    calories: 90,
    vitaminC: 120,
    protein: 1,
    energy: 85,
    detox: 70,
    price: 45,
    benefit: 'Vibrant vitamin C surge to support deep collagen synthesis and immunity.'
  },

  // FRUITS
  {
    id: 'fruit-avocado',
    name: 'Velvety Avocado',
    category: 'fruit',
    color: '#C7D980', // Soft avocado green
    calories: 120,
    vitaminC: 10,
    protein: 2,
    energy: 80,
    detox: 60,
    price: 60,
    benefit: 'Incredible monounsaturated fatty acids that fuel brainpower and heart health.'
  },
  {
    id: 'fruit-dragon',
    name: 'Fuchsia Dragon Fruit',
    category: 'fruit',
    color: '#E0218A', // Electric Magenta
    calories: 60,
    vitaminC: 30,
    protein: 1,
    energy: 65,
    detox: 85,
    price: 70,
    benefit: 'High-antioxidant superfruit loaded with gut-loving prebiotics.'
  },
  {
    id: 'fruit-mango',
    name: 'Alphonso Mango',
    category: 'fruit',
    color: '#FFC83B', // Mango Gold
    calories: 95,
    vitaminC: 75,
    protein: 1,
    energy: 90,
    detox: 50,
    price: 50,
    benefit: 'Luxurious source of digestive enzymes and high immunizing Vitamin A.'
  },
  {
    id: 'fruit-beet',
    name: 'Organic Red Beet',
    category: 'fruit',
    color: '#8E001C', // Deep red
    calories: 40,
    vitaminC: 12,
    protein: 1,
    energy: 70,
    detox: 95,
    price: 35,
    benefit: 'Naturally expands blood vessels (nitric oxide) to boost physical stamina.'
  },
  {
    id: 'fruit-spinach',
    name: 'Baby Spinach',
    category: 'fruit',
    color: '#2A5D33', // Deep leafy green
    calories: 20,
    vitaminC: 25,
    protein: 2,
    energy: 55,
    detox: 98,
    price: 30,
    benefit: 'Full of bioavailable iron, magnesium, and purifying plant chlorophyll.'
  },

  // SUPERFOODS
  {
    id: 'super-moringa',
    name: 'Moringa Powder',
    category: 'superfood',
    color: '#3E5C38', // Dust green
    calories: 15,
    vitaminC: 45,
    protein: 3,
    energy: 85,
    detox: 92,
    price: 25,
    benefit: 'The Miracle Tree. Gram-for-gram has more calcium than milk, more iron than spinach.'
  },
  {
    id: 'super-ginger',
    name: 'Zesty Ginger Press',
    category: 'superfood',
    color: '#E6D3A0', // Pale yellow spice
    calories: 10,
    vitaminC: 15,
    protein: 0,
    energy: 75,
    detox: 80,
    price: 15,
    benefit: 'Powerful gingerols to ease digestive bloating and soothe muscular soreness.'
  },
  {
    id: 'super-turmeric',
    name: 'Golden Turmeric',
    category: 'superfood',
    color: '#F08A18', // Bright orange root
    calories: 12,
    vitaminC: 8,
    protein: 0,
    energy: 70,
    detox: 88,
    price: 20,
    benefit: 'Active curcumin, a natural master anti-inflammatory agent for joints.'
  },
  {
    id: 'super-chia',
    name: 'Sabja / Chia Seeds',
    category: 'superfood',
    color: '#4E4D4E', // Seed speckled grey
    calories: 35,
    vitaminC: 0,
    protein: 2,
    energy: 60,
    detox: 82,
    price: 15,
    benefit: 'Exceptional internal coolant that forms a soothing, fiber-rich digestive gel.'
  },
  {
    id: 'super-protein',
    name: 'Organic Pea Protein',
    category: 'superfood',
    color: '#DCE7C5', // Soft green beige
    calories: 60,
    vitaminC: 0,
    protein: 15,
    energy: 95,
    detox: 40,
    price: 40,
    benefit: 'Hypoallergenic plant-based protein supporting skeletal muscle repair.'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Srujana Penugonda',
    rating: 5,
    text: 'Nutree Sip is my absolute favorite place in Vijayawada! Their Avocado Spinach blend is thick, creamy, and naturally sweetened with dates. The white interior is so peaceful, clean, and full of natural vibes.',
    date: '2 weeks ago',
    source: 'Google'
  },
  {
    id: 'rev-2',
    author: 'Gopi Krishna',
    rating: 5,
    text: 'Excellent quality cold-pressed juices. No added sugar, no water dilution. The Pome 7 Star and Turmeric Tonic are incredible. You can literally feel the nutrient density in every single sip. Highly recommended for fitness lovers.',
    date: '1 month ago',
    source: 'Google'
  },
  {
    id: 'rev-3',
    author: 'Meenakshi N.',
    rating: 5,
    text: 'I love their sugarcane juice combinations! Sabja cane juice is a lifesaver in the summer. They also serve a protein-packed dosa breakfast which is extremely healthy and guilt-free. Outstanding concept and cleanliness.',
    date: '3 weeks ago',
    source: 'Google'
  },
  {
    id: 'rev-4',
    author: 'Vikramaditya S.',
    rating: 5,
    text: 'Most hygiene-focused cafe I have seen. The fruit is selected meticulously, and cold pressing ensures maximum vitamins are retained. The owner is knowledgeable about therapeutic nutrition. A true gem!',
    date: '3 days ago',
    source: 'Direct'
  }
];
