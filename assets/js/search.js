// ============================================================
// SEARCH.JS — MASTER PRODUCT CATALOG (NO localStorage)
// Works from ANY page: Home, Occasions, About, etc.
// ============================================================

// =============================
// 🌸 MASTER PRODUCT DATABASE
// =============================
const masterCatalog = [
  // === ROSES (rose.js) ===
  { id: "rose-blue-sapphire",   title: "Blue Sapphire Roses",         category: "Roses",      price: "$42",  image: "assets/img/items/roses/rose_1.jpg",  link: "details.html?id=rose-blue-sapphire" },
  { id: "rose-rainbow-romance", title: "Rainbow Romance Roses",       category: "Roses",      price: "$48",  image: "assets/img/items/roses/rose_2.jpg",  link: "details.html?id=rose-rainbow-romance" },
  { id: "rose-golden-sunshine", title: "Golden Sunshine Roses",       category: "Roses",      price: "$35",  image: "assets/img/items/roses/rose_3.jpg",  link: "details.html?id=rose-golden-sunshine" },
  { id: "rose-ruby-red",        title: "Ruby Red Romance",            category: "Roses",      price: "$45",  image: "assets/img/items/roses/rose_5.jpg",  link: "details.html?id=rose-ruby-red" },
  { id: "rose-peach-paradise",  title: "Peach Paradise Roses",        category: "Roses",      price: "$38",  image: "assets/img/items/roses/rose_6.jpg",  link: "details.html?id=rose-peach-paradise" },
  { id: "rose-blush-pink",      title: "Blush Pink Dream",            category: "Roses",      price: "$40",  image: "assets/img/items/roses/rose_7.jpg",  link: "details.html?id=rose-blush-pink" },
  { id: "rose-pure-white",      title: "Pure White Elegance",         category: "Roses",      price: "$52",  image: "assets/img/items/roses/rose_9.jpg",  link: "details.html?id=rose-pure-white" },
  { id: "rose-soft-pink",       title: "Soft Pink Ribbon Roses",      category: "Roses",      price: "$36",  image: "assets/img/items/roses/rose_10.jpg", link: "details.html?id=rose-soft-pink" },

  // === TULIPS (tulip.js) ===
  { id: "tulip-rainbow",        title: "Rainbow Mixed Tulips",        category: "Tulips",     price: "$32",  image: "assets/img/items/tulips/tulip_1.jpg", link: "details.html?id=tulip-rainbow" },
  { id: "tulip-red-white",      title: "Red & White Romance Tulips",  category: "Tulips",     price: "$38",  image: "assets/img/items/tulips/tulip_2.jpg", link: "details.html?id=tulip-red-white" },
  { id: "tulip-pure-white",     title: "Pure White Elegance Tulips",  category: "Tulips",     price: "$35",  image: "assets/img/items/tulips/tulip_3.jpg", link: "details.html?id=tulip-pure-white" },
  { id: "tulip-lavender",       title: "Lavender Love Tulips",        category: "Tulips",     price: "$34",  image: "assets/img/items/tulips/tulip_5.jpg", link: "details.html?id=tulip-lavender" },
  { id: "tulip-ruby-red",       title: "Ruby Red Tulip Bouquet",      category: "Tulips",     price: "$36",  image: "assets/img/items/tulips/tulip_6.jpg", link: "details.html?id=tulip-ruby-red" },
  { id: "tulip-blush-pink",     title: "Blush Pink Tulip Bouquet",    category: "Tulips",     price: "$33",  image: "assets/img/items/tulips/tulip_8.jpg", link: "details.html?id=tulip-blush-pink" },

  // === LILIES (lily.js) ===
  { id: "lily-sunset-orange",   title: "Sunset Orange Tiger Lilies",  category: "Lilies",     price: "$42",  image: "assets/img/items/lilys/lily_2.jpg",  link: "details.html?id=lily-sunset-orange" },
  { id: "lily-pink-galaxy",     title: "Pink Galaxy Stargazer Lilies",category: "Lilies",     price: "$40",  image: "assets/img/items/lilys/lily_4.jpg",  link: "details.html?id=lily-pink-galaxy" },
  { id: "lily-blush-pink",      title: "Blush Pink Bouquet Lilies",   category: "Lilies",     price: "$48",  image: "assets/img/items/lilys/lily_6.jpg",  link: "details.html?id=lily-blush-pink" },
  { id: "lily-white-heaven",    title: "White Heaven Lilies",         category: "Lilies",     price: "$36",  image: "assets/img/items/lilys/lily_7.jpg",  link: "details.html?id=lily-white-heaven" },
  { id: "lily-ocean-blue",      title: "Ocean Blue Magic Lilies",     category: "Lilies",     price: "$44",  image: "assets/img/items/lilys/lily_9.jpg",  link: "details.html?id=lily-ocean-blue" },
  { id: "lily-pastel-dream",    title: "Pastel Pink Dream Lilies",    category: "Lilies",     price: "$50",  image: "assets/img/items/lilys/lily_10.jpg", link: "details.html?id=lily-pastel-dream" },

  // === SUNFLOWERS (sunflower.js) ===
  { id: "sunflower-classic",      title: "Classic Yellow Sunflower Bouquet", category: "Sunflowers", price: "$28", image: "assets/img/items/sunflowers/sunflower_2.jpg",  link: "details.html?id=sunflower-classic" },
  { id: "sunflower-sunny-basket", title: "Sunny Day Basket",               category: "Sunflowers", price: "$32", image: "assets/img/items/sunflowers/sunflower_3.jpg",  link: "details.html?id=sunflower-sunny-basket" },
  { id: "sunflower-golden-vase",  title: "Golden Vase Arrangement",        category: "Sunflowers", price: "$38", image: "assets/img/items/sunflowers/sunflower_4.jpg",  link: "details.html?id=sunflower-golden-vase" },
  { id: "sunflower-giant-heart",  title: "Giant Sunflower Heart",          category: "Sunflowers", price: "$45", image: "assets/img/items/sunflowers/sunflower_6.jpg",  link: "details.html?id=sunflower-giant-heart" },
  { id: "sunflower-elegant",      title: "Elegant Wrapped Sunflowers",     category: "Sunflowers", price: "$36", image: "assets/img/items/sunflowers/sunflower_10.jpg", link: "details.html?id=sunflower-elegant" },

  // === DAISIES (daisy.js) ===
  { id: "daisy-golden",      title: "Golden Daisy Sunshine",   category: "Daisies", price: "$34", image: "assets/img/items/daisies/beautifuldaisy.jpg",   link: "details.html?id=daisy-golden" },
  { id: "daisy-pure-white",  title: "Pure White Daisy Bloom",  category: "Daisies", price: "$36", image: "assets/img/items/daisies/daisies.jpg",          link: "details.html?id=daisy-pure-white" },
  { id: "daisy-soft-charm",  title: "Soft Daisy Charm",        category: "Daisies", price: "$38", image: "assets/img/items/daisies/daisy.jpg",            link: "details.html?id=daisy-soft-charm" },
  { id: "daisy-blue-magic",  title: "Blue Daisy Magic",        category: "Daisies", price: "$40", image: "assets/img/items/daisies/prettybluedaisy.jpg",  link: "details.html?id=daisy-blue-magic" },
  { id: "daisy-rosy-garden", title: "Rosy Daisy Garden",       category: "Daisies", price: "$37", image: "assets/img/items/daisies/rosiedaisie.jpg",      link: "details.html?id=daisy-rosy-garden" },
  { id: "daisy-simple-white",title: "Simple White Daisy Wrap", category: "Daisies", price: "$32", image: "assets/img/items/daisies/whitedaisy.jpg",       link: "details.html?id=daisy-simple-white" },

  // === ORCHIDS (orchids.js) ===
  { id: "orchid-purple-majesty", title: "Purple Majesty Orchids",    category: "Orchids", price: "$58", image: "assets/img/items/orchids/orchid_1.jpg",  link: "details.html?id=orchid-purple-majesty" },
  { id: "orchid-pink-champagne", title: "Pink Champagne Orchids",    category: "Orchids", price: "$70", image: "assets/img/items/orchids/orchid_5.jpg",  link: "details.html?id=orchid-pink-champagne" },
  { id: "orchid-sunset-coral",   title: "Sunset Coral Orchids",      category: "Orchids", price: "$60", image: "assets/img/items/orchids/orchid_6.jpg",  link: "details.html?id=orchid-sunset-coral" },
  { id: "orchid-pink-cascade",   title: "Pink Cascade Orchids",      category: "Orchids", price: "$52", image: "assets/img/items/orchids/orchid_7.jpg",  link: "details.html?id=orchid-pink-cascade" },
  { id: "orchid-golden-sunrise", title: "Golden Sunrise Orchids",    category: "Orchids", price: "$48", image: "assets/img/items/orchids/orchid_9.jpg",  link: "details.html?id=orchid-golden-sunrise" },
  { id: "orchid-ocean-breeze",   title: "Ocean Breeze Blue Orchids", category: "Orchids", price: "$72", image: "assets/img/items/orchids/orchid_10.jpg", link: "details.html?id=orchid-ocean-breeze" },

  // === MINI ROSES (minirose.js) ===
  { id: "minirose-crimson",      title: "Crimson Mini Rose Bouquet", category: "Mini Roses", price: "$32", image: "assets/img/items/minirose/redminirose.jpg",      link: "details.html?id=minirose-crimson" },
  { id: "minirose-pinky-baby",   title: "Pinky Baby Rose Wrap",      category: "Mini Roses", price: "$28", image: "assets/img/items/minirose/pinkybabyrosie.jpg",   link: "details.html?id=minirose-pinky-baby" },
  { id: "minirose-pretty-pink",  title: "Pretty Pink Rosie Bunch",   category: "Mini Roses", price: "$36", image: "assets/img/items/minirose/prettypinkyrosie.jpg", link: "details.html?id=minirose-pretty-pink" },
  { id: "minirose-ocean-peach",  title: "Ocean Peach Rosie Bouquet", category: "Mini Roses", price: "$34", image: "assets/img/items/minirose/oceanrosie.jpg",       link: "details.html?id=minirose-ocean-peach" },
  { id: "minirose-golden-sunset",title: "Golden Sunset Rosie",       category: "Mini Roses", price: "$38", image: "assets/img/items/minirose/goldenrosie.jpg",      link: "details.html?id=minirose-golden-sunset" },
  { id: "minirose-fairy-white",  title: "Fairy White Rosie Bouquet", category: "Mini Roses", price: "$30", image: "assets/img/items/minirose/fairywhiterosie.jpg",  link: "details.html?id=minirose-fairy-white" },

  // === BUTTERCUPS (buttercup.js) ===
  { id: "buttercup-golden", title: "Golden Buttercup Bouquet",     category: "Buttercup", price: "$25", image: "assets/img/items/buttercup/buttercup.jpg",         link: "details.html?id=buttercup-golden" },
  { id: "buttercup-cream",  title: "Cream & Gold Buttercup Wrap",  category: "Buttercup", price: "$28", image: "assets/img/items/buttercup/buttercup6.jpg",        link: "details.html?id=buttercup-cream" },
  { id: "buttercup-modern", title: "Modern Buttercup Arrangement", category: "Buttercup", price: "$38", image: "assets/img/items/buttercup/modernbuttercup.jpg",   link: "details.html?id=buttercup-modern" },
  { id: "buttercup-sunset", title: "Sunset Orange Buttercup",      category: "Buttercup", price: "$32", image: "assets/img/items/buttercup/orangebuttercup.jpg",   link: "details.html?id=buttercup-sunset" },
  { id: "buttercup-rosy",   title: "Rosy Pink Buttercup Bundle",   category: "Buttercup", price: "$27", image: "assets/img/items/buttercup/pinkbuttercup.jpg",     link: "details.html?id=buttercup-rosy" },

  // === DAFFODILS (daffodils.js) ===
  { id: "daffodil-baby",        title: "Baby Spring Daffodils",    category: "Daffodils", price: "$29", image: "assets/img/items/daffodils/babydaffoldis.jpg",         link: "details.html?id=daffodil-baby" },
  { id: "daffodil-classic",     title: "Classic Yellow Daffodils", category: "Daffodils", price: "$27", image: "assets/img/items/daffodils/daffoldilsss.jpg",          link: "details.html?id=daffodil-classic" },
  { id: "daffodil-golden",      title: "Golden Spring Elegance",   category: "Daffodils", price: "$35", image: "assets/img/items/daffodils/gorgousdaffoldils.jpg",     link: "details.html?id=daffodil-golden" },
  { id: "daffodil-lavender",    title: "Lavender Sunshine Mix",    category: "Daffodils", price: "$38", image: "assets/img/items/daffodils/lavenderdaffoldils.jpg",    link: "details.html?id=daffodil-lavender" },
  { id: "daffodil-lightyellow", title: "Light Yellow Dream",       category: "Daffodils", price: "$31", image: "assets/img/items/daffodils/lightyellowdaffoldils.jpg", link: "details.html?id=daffodil-lightyellow" },

  // === MIXED BOUQUETS (mixed_flower.js) ===
  { id: "mixed-pink-garden",      title: "Pink Garden Delight",     category: "Mixed", price: "$38", image: "assets/img/items/mixed/mixed_1.jpg",  link: "details.html?id=mixed-pink-garden" },
  { id: "mixed-sweet-blossom",    title: "Sweet Blossom Dream",     category: "Mixed", price: "$42", image: "assets/img/items/mixed/mixed_2.jpg",  link: "details.html?id=mixed-sweet-blossom" },
  { id: "mixed-white-daisy",      title: "White Daisy Charm",       category: "Mixed", price: "$45", image: "assets/img/items/mixed/mixed_3.jpg",  link: "details.html?id=mixed-white-daisy" },
  { id: "mixed-soft-pastel",      title: "Soft Pastel Love",        category: "Mixed", price: "$44", image: "assets/img/items/mixed/mixed_6.jpg",  link: "details.html?id=mixed-soft-pastel" },
  { id: "mixed-lavender-whisper", title: "Lavender Whisper",        category: "Mixed", price: "$36", image: "assets/img/items/mixed/mixed_7.jpg",  link: "details.html?id=mixed-lavender-whisper" },
  { id: "mixed-spring-morning",   title: "Spring Morning Glow",     category: "Mixed", price: "$48", image: "assets/img/items/mixed/mixed_8.jpg",  link: "details.html?id=mixed-spring-morning" },
  { id: "mixed-blush-blossom",    title: "Blush Blossom Fantasy",   category: "Mixed", price: "$50", image: "assets/img/items/mixed/mixed_9.jpg",  link: "details.html?id=mixed-blush-blossom" },
  { id: "mixed-white-elegance",   title: "White Elegance Bouquet",  category: "Mixed", price: "$47", image: "assets/img/items/mixed/mixed_10.jpg", link: "details.html?id=mixed-white-elegance" },

  // === VIP BOUQUETS (vip.js) ===
  { id: "vip-1", title: "Tulip Mix Color",        category: "VIP Bouquets", price: "$150",   image: "assets/img/items/vip/vip_1.jpg", link: "details.html?id=vip-1" },
  { id: "vip-2", title: "Tulips Bouquet",         category: "VIP Bouquets", price: "$200",   image: "assets/img/items/vip/vip_2.jpg", link: "details.html?id=vip-2" },
  { id: "vip-3", title: "White Tulips Luxury",    category: "VIP Bouquets", price: "$238.85",image: "assets/img/items/vip/vip_3.jpg", link: "details.html?id=vip-3" },
  { id: "vip-4", title: "Pink VIP Flowers",       category: "VIP Bouquets", price: "$250.8", image: "assets/img/items/vip/vip_4.jpg", link: "details.html?id=vip-4" },
  { id: "vip-5", title: "Mini Rose Pink VIP",     category: "VIP Bouquets", price: "$299",   image: "assets/img/items/vip/vip_5.jpg", link: "details.html?id=vip-5" },
  { id: "vip-6", title: "White Lily VIP Flowers", category: "VIP Bouquets", price: "$310",   image: "assets/img/items/vip/vip_6.jpg", link: "details.html?id=vip-6" },
  { id: "vip-7", title: "Ultimate VIP Flowers",   category: "VIP Bouquets", price: "$238.85",image: "assets/img/items/vip/vip_7.jpg", link: "details.html?id=vip-7" },

  // === BEARS & CHOCOLATES (bearchocolate.js) ===
  { id: "bear_1",       title: "Soft Classic Teddy Bear",    category: "Gifts",     price: "$45", image: "assets/img/items/bear/bear_1.jpg",       link: "giftdetail.html?id=bear_1" },
  { id: "bear_2",       title: "Elegant Pink Dress Bear",    category: "Gifts",     price: "$52", image: "assets/img/items/bear/bear_2.jpg",       link: "giftdetail.html?id=bear_2" },
  { id: "bear_3",       title: "Mini Cute Bear",             category: "Gifts",     price: "$38", image: "assets/img/items/bear/bear_3.jpg",       link: "giftdetail.html?id=bear_3" },
  { id: "bear_6",       title: "Pink Love Bear",             category: "Gifts",     price: "$55", image: "assets/img/items/bear/bear_6.jpg",       link: "giftdetail.html?id=bear_6" },
  { id: "bear_7",       title: "Classic Brown Bear",         category: "Gifts",     price: "$49", image: "assets/img/items/bear/bear_7.jpg",       link: "giftdetail.html?id=bear_7" },
  { id: "chocolate_1",  title: "Luxury Chocolate Box",       category: "Chocolates",price: "$48", image: "assets/img/items/chocolate/chocolate_1.jpg", link: "giftdetail.html?id=chocolate_1" },
  { id: "chocolate_2",  title: "Heart Chocolate Box",        category: "Chocolates",price: "$52", image: "assets/img/items/chocolate/chocolate_2.jpg", link: "giftdetail.html?id=chocolate_2" },
  { id: "chocolate_3",  title: "Strawberry Chocolate Set",   category: "Chocolates",price: "$60", image: "assets/img/items/chocolate/chocolate_3.jpg", link: "giftdetail.html?id=chocolate_3" },
  { id: "chocolate_4",  title: "Premium Chocolate Collection",category: "Chocolates",price: "$55", image: "assets/img/items/chocolate/chocolate_4.jpg", link: "giftdetail.html?id=chocolate_4" },
  { id: "chocolate_5",  title: "Luxury Valentine Chocolate", category: "Chocolates",price: "$58", image: "assets/img/items/chocolate/chocolate_5.jpg", link: "giftdetail.html?id=chocolate_5" }
];

// =============================
// 🌸 SEARCH INPUT SETUP
// =============================
const searchInput = document.querySelector('.search-input');
const isSearchPage = window.location.pathname.includes("search.html");


// =============================
// 🌸 SMART SEARCH FUNCTION
// =============================
function findBestMatch(query) {
  const q = query.toLowerCase().trim();
  if (!q) return null;

  // 1️⃣ EXACT TITLE MATCH (case insensitive)
  const exact = masterCatalog.find(p => p.title.toLowerCase() === q);
  if (exact) return exact;

  // 2️⃣ TITLE STARTS WITH QUERY
  const startsWith = masterCatalog.find(p => p.title.toLowerCase().startsWith(q));
  if (startsWith) return startsWith;

  // 3️⃣ QUERY STARTS WITH TITLE
  const queryStartsWithTitle = masterCatalog.find(p => q.startsWith(p.title.toLowerCase()));
  if (queryStartsWithTitle) return queryStartsWithTitle;

  // 4️⃣ TITLE INCLUDES QUERY
  const includes = masterCatalog.find(p => p.title.toLowerCase().includes(q));
  if (includes) return includes;

  // 5️⃣ QUERY INCLUDES TITLE
  const includedByQuery = masterCatalog.find(p => q.includes(p.title.toLowerCase()));
  if (includedByQuery) return includedByQuery;

  // 6️⃣ ALL WORDS MATCH IN ANY ORDER & ANY CASE
  const qWords = q.split(/\s+/).filter(Boolean);
  if (qWords.length > 1) {
    const allWordsMatch = masterCatalog.find(p => {
      const titleWords = p.title.toLowerCase().split(/\s+/);
      return qWords.every(w => titleWords.some(tw => tw === w || tw.includes(w) || w.includes(tw)));
    });
    if (allWordsMatch) return allWordsMatch;
  }

  // 7️⃣ CATEGORY MATCH (for broad searches like "roses", "tulips")
  const categoryMatch = masterCatalog.find(p =>
    p.category.toLowerCase() === q || p.category.toLowerCase().includes(q)
  );
  if (categoryMatch) return { isCategory: true, category: categoryMatch.category };

  return null;
}


// =============================
// 🌸 FIND ALL MATCHING PRODUCTS
// =============================
function findAllMatches(query) {
  const q = query.toLowerCase().trim();
  if (!q) return [];

  const qWords = q.split(/\s+/).filter(Boolean);

  return masterCatalog.filter(p => {
    const title = p.title.toLowerCase();
    const category = p.category.toLowerCase();
    const fullText = title + " " + category;

    // Check if all query words appear somewhere in title or category
    return qWords.every(word => fullText.includes(word));
  }).sort((a, b) => {
    // Sort by relevance: exact matches first, then starts with, then includes
    const aTitle = a.title.toLowerCase();
    const bTitle = b.title.toLowerCase();

    if (aTitle === q && bTitle !== q) return -1;
    if (bTitle === q && aTitle !== q) return 1;
    if (aTitle.startsWith(q) && !bTitle.startsWith(q)) return -1;
    if (bTitle.startsWith(q) && !aTitle.startsWith(q)) return 1;
    return 0;
  });
}


// =============================
// 🌸 CATEGORY PAGE REDIRECTS
// =============================
const categoryPages = {
  "rose": "rose.html", "roses": "rose.html",
  "orchid": "orchids.html", "orchids": "orchids.html",
  "tulip": "tulip.html", "tulips": "tulip.html",
  "lily": "lily.html", "lilies": "lily.html",
  "sunflower": "sunflower.html", "sunflowers": "sunflower.html",
  "daisy": "daisies.html", "daisies": "daisies.html",
  "daffodil": "daffodils.html", "daffodils": "daffodils.html",
  "buttercup": "buttercup.html", "buttercups": "buttercup.html",
  "mixed": "mixed_flower.html", "mixed bouquet": "mixed_flower.html",
  "minirose": "minirose.html", "mini rose": "minirose.html", "mini roses": "minirose.html",
  "vip": "vip.html", "vip bouquet": "vip.html",
  "bear": "valentine.html", "bears": "valentine.html",
  "chocolate": "valentine.html", "chocolates": "valentine.html",
  "gift": "occasions.html", "gifts": "occasions.html",
  "jewelry": "occasions.html", "mug": "occasions.html",
  "succulent": "occasions.html", "tea": "occasions.html",
  "basket": "occasions.html", "garden": "occasions.html",
  "gift box": "occasions.html", "romantic box": "occasions.html"
};

// Check if query is a PURE category keyword (not a product name containing a category word)
function isPureCategoryQuery(value) {
  const v = value.toLowerCase().trim();
  const wordCount = v.split(/\s+/).length;

  // Only treat as pure category if 1-2 words AND matches a category key exactly
  if (wordCount > 2) return false;

  const sortedKeys = Object.keys(categoryPages).sort((a, b) => b.length - a.length);

  for (let key of sortedKeys) {
    if (v === key || v === key + "s" || v === key + "es") {
      return true;
    }
  }

  return false;
}

function redirectIfPureCategory(value) {
  if (!isPureCategoryQuery(value)) return false;

  const v = value.toLowerCase().trim();
  const sortedKeys = Object.keys(categoryPages).sort((a, b) => b.length - a.length);

  for (let key of sortedKeys) {
    if (v === key || v === key + "s" || v === key + "es" || v === key.replace(/s$/, "")) {
      window.location.href = categoryPages[key];
      return true;
    }
  }

  return false;
}


// =============================
// 🌸 ENTER KEY NAVIGATION
// =============================
if (searchInput) {
  searchInput.addEventListener('keypress', function (e) {
    if (e.key !== 'Enter') return;
    e.preventDefault();

    const rawValue = this.value.trim();
    if (!rawValue) return;

    saveSearchHistory(rawValue);
    const value = rawValue.toLowerCase();

    // STEP 1: Check if it's a pure category query (e.g., "roses", "bears", "chocolates")
    // Only redirect to category page for SHORT exact category matches
    if (isPureCategoryQuery(rawValue)) {
      if (redirectIfPureCategory(rawValue)) return;
    }

    // STEP 2: Try to find a SPECIFIC product match first
    // This ensures "Soft Classic Teddy Bear" goes to the product page, not valentine.html
    const match = findBestMatch(rawValue);

    if (match && !match.isCategory) {
      window.location.href = match.link;
      return;
    }

    // STEP 3: If no specific product found, check for category match
    if (match && match.isCategory) {
      const catKey = match.category.toLowerCase();
      for (let key in categoryPages) {
        if (catKey === key || catKey.includes(key)) {
          window.location.href = categoryPages[key];
          return;
        }
      }
    }

    // STEP 4: FALLBACK → SEARCH RESULTS PAGE
    window.location.href = `search.html?q=${encodeURIComponent(rawValue)}`;
  });
}


// =============================
// 🌸 LIVE FILTER (CURRENT PAGE ONLY)
// =============================
function filterCurrentPage(searchTerm) {
  const products = document.querySelectorAll('.product__item');
  const value = searchTerm.toLowerCase().trim();

  products.forEach(product => {
    const title = product.querySelector('.product__title')?.textContent.toLowerCase() || "";
    const category = product.querySelector('.product__category')?.textContent.toLowerCase() || "";

    product.style.display = (title.includes(value) || category.includes(value)) ? "" : "none";
  });
}

if (searchInput && !isSearchPage) {
  searchInput.addEventListener('keyup', function () {
    filterCurrentPage(this.value);
  });
}


// =============================
// 🌸 SEARCH RESULTS PAGE RENDER
// =============================
if (isSearchPage) {
  const params = new URLSearchParams(window.location.search);
  const rawQuery = params.get("q") || "";
  const query = rawQuery.toLowerCase();

  const resultsContainer = document.getElementById("search-results");
  const titleEl = document.getElementById("search-title");
  const noResults = document.getElementById("no-results");

  if (titleEl) titleEl.textContent = `Results for "${rawQuery}"`;

  // Use findAllMatches for better results
  const filtered = findAllMatches(rawQuery);

  if (filtered.length === 0) {
    if (noResults) noResults.style.display = "block";
  } else {
    filtered.forEach(p => {
      resultsContainer.innerHTML += `
        <div class="product__item">
          <div class="product__banner">
            <a href="${p.link}" class="product__images">
              <img src="${p.image}" class="product__img default" alt="${p.title}" />
            </a>
          </div>
          <div class="product__content">
            <span class="product__category">${p.category}</span>
            <a href="${p.link}"><h3 class="product__title">${p.title}</h3></a>
            <div class="product__price flex"><span class="new__price">${p.price}</span></div>
          </div>
        </div>
      `;
    });
  }
}

// =============================
// 🌸 SEARCH HISTORY
// =============================
function saveSearchHistory(query) {
  let history = JSON.parse(localStorage.getItem("lioraSearchHistory")) || [];

  // remove duplicates
  history = history.filter(item => item.toLowerCase() !== query.toLowerCase());

  // add to top
  history.unshift(query);

  // keep only last 6 searches
  history = history.slice(0, 6);

  localStorage.setItem("lioraSearchHistory", JSON.stringify(history));
}

function getHistoryImage(query) {
  const q = query.toLowerCase().trim();

  // Try exact match first
  let match = masterCatalog.find(p => p.title.toLowerCase() === q);
  if (match) return match.image;

  // Try title includes query
  match = masterCatalog.find(p => p.title.toLowerCase().includes(q));
  if (match) return match.image;

  // Try query includes title
  match = masterCatalog.find(p => q.includes(p.title.toLowerCase()));
  if (match) return match.image;

  // Try category match
  match = masterCatalog.find(p =>
    p.category.toLowerCase() === q || p.category.toLowerCase().includes(q)
  );
  if (match) return match.image;

  // Try word-by-word matching
  const qWords = q.split(/\s+/).filter(Boolean);
  if (qWords.length > 0) {
    match = masterCatalog.find(p => {
      const titleWords = p.title.toLowerCase().split(/\s+/);
      return qWords.some(w => titleWords.some(tw => tw.includes(w) || w.includes(tw)));
    });
    if (match) return match.image;
  }

  return null;
}

function removeSearchHistory(query) {
  let history = JSON.parse(localStorage.getItem("lioraSearchHistory")) || [];
  history = history.filter(item => item.toLowerCase() !== query.toLowerCase());
  localStorage.setItem("lioraSearchHistory", JSON.stringify(history));
  showSearchHistory();
}

function showSearchHistory() {
  const history = JSON.parse(localStorage.getItem("lioraSearchHistory")) || [];
  const dropdown = document.getElementById("search-history");

  if (!dropdown) return;

  if (history.length === 0) {
    dropdown.style.display = "none";
    return;
  }

  dropdown.innerHTML = `<div class="history-header">Recent searches</div>`;

  history.forEach(item => {
    const img = getHistoryImage(item);
    const imgHTML = img
      ? `<img src="${img}" class="history-thumb" alt="${item}" />`
      : `<div class="history-thumb history-thumb--placeholder">🔍</div>`;

    dropdown.innerHTML += `
      <div class="history-item" data-query="${item.replace(/"/g, '&quot;')}">
        ${imgHTML}
        <span class="history-item__text">${item}</span>
        <button class="history-item__remove" data-remove="${item.replace(/"/g, '&quot;')}" title="Remove">✕</button>
      </div>
    `;
  });

  dropdown.style.display = "block";
}

document.addEventListener("click", function (e) {
  // Remove button clicked
  const removeBtn = e.target.closest(".history-item__remove");
  if (removeBtn) {
    e.stopPropagation();
    removeSearchHistory(removeBtn.dataset.remove);
    return;
  }

  // History item clicked (anywhere except the X)
  const historyItem = e.target.closest(".history-item");
  if (historyItem && historyItem.dataset.query) {
    window.location.href = `search.html?q=${encodeURIComponent(historyItem.dataset.query)}`;
  }
});

if (searchInput) {
  searchInput.addEventListener("focus", showSearchHistory);
}

document.addEventListener("click", function (e) {
  const box = document.getElementById("search-history");
  if (!e.target.closest(".custom-search")) {
    if (box) box.style.display = "none";
  }
});

function showInvalidToast() {
  const toast = document.getElementById("invalid-toast");
  const input = document.querySelector(".search-input");
  if (!toast) return;

  // Shake the input
  input?.classList.add("invalid");
  setTimeout(() => input?.classList.remove("invalid"), 600);

  // Show toast
  toast.classList.remove("hide");
  toast.classList.add("show");

  // Hide after 2.8s
  setTimeout(() => {
    toast.classList.add("hide");
    setTimeout(() => toast.classList.remove("show", "hide"), 300);
  }, 2800);
}