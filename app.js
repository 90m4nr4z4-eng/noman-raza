const CONFIG = {
  brandName: "बिज़नेस कैटलॉग",
  whatsappNumber: "917571981834", // देश कोड सहित अपना WhatsApp नंबर डालें
  currency: "₹"
};

const PRODUCTS = [
  {
    id: "p1",
    name: "बनारसी ज़री सिल्क साड़ी",
    category: "साड़ी",
    price: 3450,
    image: "https://via.placeholder.com/600x400/122220/d4af37?text=Banarasi+Silk"
  },
  {
    id: "p2",
    name: "डायबल हैंडलूम दुपट्टा",
    category: "दुपट्टा",
    price: 850,
    image: "https://via.placeholder.com/600x400/122220/d4af37?text=Dupatta"
  },
  {
    id: "p3",
    name: "कॉटन सिल्क थान / फ़ैब्रिक",
    category: "फ़ैब्रिक",
    price: 620,
    image: "https://via.placeholder.com/600x400/122220/d4af37?text=Fabric"
  }
];

let activeCategory = "सभी";

const brandNameEl = document.getElementById("brandName");
const headerWaBtn = document.getElementById("headerWaBtn");
const searchInput = document.getElementById("searchInput");
const categoryBar = document.getElementById("categoryBar");
const catalogGrid = document.getElementById("catalogGrid");
const yearEl = document.getElementById("year");

function buildWaLink(text) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

function initHeader() {
  brandNameEl.textContent = CONFIG.brandName;
  document.title = CONFIG.brandName;
  headerWaBtn.href = buildWaLink(`नमस्ते ${CONFIG.brandName}, मुझे कैटलॉग के बारे में जानकारी चाहिए।`);
  yearEl.textContent = new Date().getFullYear();
}

function renderCategories() {
  const categories = ["सभी", ...new Set(PRODUCTS.map((p) => p.category))];
  categoryBar.innerHTML = "";

  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `chip ${cat === activeCategory ? "active" : ""}`;
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeCategory = cat;
      renderCategories();
      renderProducts();
    });
    categoryBar.appendChild(btn);
  });
}

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = PRODUCTS.filter((item) => {
    const matchesCat = activeCategory === "सभी" || item.category === activeCategory;
    const matchesText =
      item.name.toLowerCase().includes(query) || item.category.toLowerCase().includes(query);
    return matchesCat && matchesText;
  });

  if (!filtered.length) {
    catalogGrid.innerHTML = `<p>इस फ़िल्टर के लिए कोई प्रोडक्ट नहीं मिला।</p>`;
    return;
  }

  catalogGrid.innerHTML = filtered
    .map((item) => {
      const msg = `ऑर्डर इंक्वायरी: ${item.name} (${CONFIG.currency}${item.price})`;
      return `
        <article class="card">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          <div class="card-body">
            <span class="badge">${item.category}</span>
            <h2>${item.name}</h2>
            <p class="price">${CONFIG.currency}${item.price.toLocaleString("en-IN")}</p>
            <a class="btn btn-gold" href="${buildWaLink(msg)}" target="_blank" rel="noopener">
              WhatsApp पर ऑर्डर करें
            </a>
          </div>
        </article>
      `;
    })
    .join("");
}

searchInput.addEventListener("input", renderProducts);

initHeader();
renderCategories();
renderProducts();
