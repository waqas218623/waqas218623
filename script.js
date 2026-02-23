const quickCategories = [
  'Chargers',
  'Earbuds',
  'Smartwatch',
  'Powerbanks',
  'Data Cables',
  'Speakers',
  'Tablets',
  'Car Chargers',
  'Headphones',
  'Mice'
];

const brands = ['ANKER', 'A4TECH', 'BASEUS', 'APPLE', 'BOYA', 'MCDODO', 'SAMSUNG', 'GREEN', 'XIAOMI', 'NOTHING'];

const priceRanges = [
  'Under Rs. 5,000',
  'Rs. 5,000 - Rs. 20,000',
  'Rs. 20,000 - Rs. 30,000',
  'Rs. 30,000 - Rs. 50,000',
  'Rs. 50,000 - Rs. 75,000',
  'Rs. 75,000 - Rs. 100,000',
  'Rs. 100,000 - Rs. 200,000',
  'Above Rs. 200,000'
];

const moreCategories = ['Action Cameras', 'Air Purifiers', 'Gaming Keyboards', 'Handfree', 'Home Security Cameras', 'Mobile Covers', 'Neckbands', 'Perfumes', 'Personal Care & Beauty', 'Wireless Chargers'];

const productData = {
  topSellers: [
    { name: 'Amazfit Nexo 3 Smartwatch', price: 'Rs. 17,999' },
    { name: 'Apple iPhone 17 Pro Max PTA', price: 'Rs. 514,999' },
    { name: 'Samsung Galaxy Watch 6', price: 'Rs. 42,999' },
    { name: 'Samsung Galaxy Buds Core', price: 'Rs. 19,299' },
    { name: 'Xiaomi TV Box S 3rd Gen', price: 'Rs. 17,499' },
    { name: 'Dyson HS08 Airwrap', price: 'Rs. 18,799' },
    { name: 'Amaze A250 Universal Stylus', price: 'Rs. 7,999' },
    { name: 'CMF Buds Pro 2', price: 'Rs. 20,999' },
    { name: 'CMF Watch Pro', price: 'Rs. 18,999' },
    { name: 'Samsung Galaxy Buds 3 Pro', price: 'Rs. 34,999' }
  ],
  newArrivals: [
    { name: 'Xiaomi TV A 32" 2026', price: 'Rs. 84,999' },
    { name: 'Xiaomi TV A 43" 2026', price: 'Rs. 106,999' },
    { name: 'Xiaomi TV A Pro 55"', price: 'Rs. 174,999' },
    { name: 'A4Tune G60NC Headphones', price: 'Rs. 11,999' },
    { name: 'JBL Tune 215BT Neckband', price: 'Rs. 7,299' }
  ],
  headphones: [
    { name: 'A4 Tune G80NC Wireless', price: 'Rs. 26,999' },
    { name: 'A4 Tune G50 Wireless', price: 'Rs. 24,999' },
    { name: 'A4 Quantum 1094 Wired', price: 'Rs. 11,999' },
    { name: 'A4Tech HS-19', price: 'Rs. 8,299' },
    { name: 'A4Tech HU-9 USB', price: 'Rs. 3,999' }
  ],
  smartphones: [
    { name: 'iPhone 17 Pro', price: 'Rs. 424,999' },
    { name: 'Redmi Note 14', price: 'Rs. 56,999' },
    { name: 'Redmi 14C', price: 'Rs. 27,999' },
    { name: 'Redmi A5', price: 'Rs. 27,999' },
    { name: 'Redmi Note 14 Pro', price: 'Rs. 72,999' }
  ],
  earbuds: [
    { name: 'Anker R50i Earbuds', price: 'Rs. 6,999' },
    { name: 'CMF Buds Hybrid ANC', price: 'Rs. 20,999' },
    { name: 'Anker Soundcore R50i NC', price: 'Rs. 9,499' },
    { name: 'Anker P20i', price: 'Rs. 12,999' },
    { name: 'Soundpeats Air 4 Pro', price: 'Rs. 14,999' }
  ],
  powerbanks: [
    { name: 'Anker Zolo 25k 165W', price: 'Rs. 28,999' },
    { name: 'Xiaomi 165W Power Bank', price: 'Rs. 21,499' },
    { name: 'Ldnio PQ52 22.5W', price: 'Rs. 8,799' },
    { name: 'Anker Zolo 20k 30W', price: 'Rs. 13,799' },
    { name: 'Mcdodo 20k Magnetic', price: 'Rs. 15,799' }
  ],
  adapters: [
    { name: 'Samsung 25W Fast Charger', price: 'Rs. 2,999' },
    { name: 'Apple 20W USB-C', price: 'Rs. 5,999' },
    { name: 'Samsung 45W Trio', price: 'Rs. 6,499' },
    { name: 'Ldnio A6140C GaN', price: 'Rs. 5,999' },
    { name: 'Anker 20W PD Adapter', price: 'Rs. 2,699' }
  ],
  mice: [
    { name: 'Logitech M171', price: 'Rs. 2,999' },
    { name: 'Logitech MX Master', price: 'Rs. 24,999' },
    { name: 'A4Tech Office Mouse', price: 'Rs. 3,799' },
    { name: 'HP Silent Mouse', price: 'Rs. 2,499' },
    { name: 'Rapoo 7200', price: 'Rs. 3,699' }
  ]
};

function imageFor(name) {
  return `https://picsum.photos/seed/${encodeURIComponent(name)}/300/220`;
}

function renderQuickCategories() {
  const row = document.getElementById('categoriesRow');
  if (!row) return;
  row.innerHTML = quickCategories.map((cat) => `<div class="cat-pill">${cat}</div>`).join('');
}

function renderSection(sectionId, title, subtitle = '') {
  const section = document.getElementById(sectionId);
  if (!section) return;

  const products = productData[sectionId] || [];

  section.innerHTML = `
    <div class="section-header">
      <h2>${title}</h2>
      ${subtitle ? `<p>${subtitle}</p>` : ''}
    </div>
    <div class="product-grid">
      ${products
        .map(
          (item) => `
          <article class="product-card">
            <img src="${imageFor(item.name)}" alt="${item.name}" />
            <h4>${item.name}</h4>
            <div class="price">${item.price}</div>
            <div class="meta">★★★★★</div>
            <button>${Math.random() > 0.5 ? 'Add to cart' : 'Select options'}</button>
          </article>
        `
        )
        .join('')}
    </div>
    <div class="view-all"><a href="products.html">View All</a></div>
  `;
}

function renderHomePage() {
  renderQuickCategories();
  renderSection('topSellers', 'Top Sellers', 'Most loved products by our customers.');
  renderSection('newArrivals', 'New Arrivals', 'Fresh picks, just landed.');
  renderSection('headphones', 'Headphones');
  renderSection('smartphones', 'Smartphones');
  renderSection('earbuds', 'Earbuds');
  renderSection('powerbanks', 'Powerbanks');
  renderSection('adapters', 'Adapters');
  renderSection('mice', 'Mouse');

  const prices = document.getElementById('priceRanges');
  if (prices) {
    prices.innerHTML = priceRanges.map((range) => `<div class="price-box">${range}</div>`).join('');
  }

  const brandGrid = document.getElementById('brandGrid');
  if (brandGrid) {
    brandGrid.innerHTML = brands.map((brand) => `<div class="brand-item">${brand}</div>`).join('');
  }

  const moreGrid = document.getElementById('moreCategories');
  if (moreGrid) {
    moreGrid.innerHTML = moreCategories.map((item) => `<div class="more-item">${item}</div>`).join('');
  }
}

function allProducts() {
  return Object.entries(productData).flatMap(([category, items]) => items.map((item) => ({ ...item, category })));
}

function renderProductsPage() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  const products = allProducts();
  const categories = Object.keys(productData);
  const uniqueBrands = brands;

  document.getElementById('categoryFilter').innerHTML = ['All Categories', ...categories]
    .map((cat) => `<option value="${cat}">${cat}</option>`)
    .join('');

  document.getElementById('productNav').innerHTML = categories
    .map((cat) => `<a href="#">${cat.charAt(0).toUpperCase() + cat.slice(1)}</a>`)
    .join('');

  document.getElementById('sidebarCategories').innerHTML = categories
    .map((cat) => `<label><input type="checkbox" /> ${cat}</label>`)
    .join('');

  document.getElementById('sidebarBrands').innerHTML = uniqueBrands
    .map((brand) => `<label><input type="checkbox" /> ${brand}</label>`)
    .join('');

  const paint = (list) => {
    grid.innerHTML = list
      .map(
        (item) => `
      <article class="product-card">
        <img src="${imageFor(item.name)}" alt="${item.name}" />
        <h4>${item.name}</h4>
        <div class="meta">${item.category}</div>
        <div class="price">${item.price}</div>
        <button>Add to cart</button>
      </article>
    `
      )
      .join('');
  };

  paint(products);

  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', () => {
    const term = searchInput.value.toLowerCase();
    paint(products.filter((item) => item.name.toLowerCase().includes(term) || item.category.includes(term)));
  });

  const categoryFilter = document.getElementById('categoryFilter');
  categoryFilter.addEventListener('change', () => {
    const cat = categoryFilter.value;
    paint(cat === 'All Categories' ? products : products.filter((item) => item.category === cat));
  });
}

renderHomePage();
renderProductsPage();
