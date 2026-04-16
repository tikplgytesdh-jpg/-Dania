// مصفوفة الـ 60 منتجاً
const products = [
    { id: 1, title: "آيفون 15 برو", price: 999, category: "إلكترونيات", img: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400" },
    { id: 2, title: "جالكسي S24", price: 1100, category: "إلكترونيات", img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400" },
    { id: 3, title: "ساعة ذكية", price: 799, category: "إلكترونيات", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400" },
    { id: 4, title: "فستان عصري", price: 120, category: "أزياء", img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400" },
    { id: 6, title: "ماكينة قهوة", price: 450, category: "منزل", img: "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?w=400" }
];

// توليد باقي الـ 60 منتجاً آلياً لملء الموقع
for (let i = 7; i <= 60; i++) {
    const cats = ["إلكترونيات", "أزياء", "منزل"];
    const randomCat = cats[Math.floor(Math.random() * cats.length)];
    products.push({
        id: i,
        title: `منتج مميز رقم ${i}`,
        price: Math.floor(Math.random() * 500) + 10,
        category: randomCat,
        img: `https://picsum.photos/400/300?random=${i}`
    });
}

let cart = [];

function renderProducts(items) {
    const grid = document.getElementById('mainProducts');
    grid.innerHTML = items.map(p => `
        <div class="card">
            <span style="font-size:12px; color:#777; background:#eee; padding:2px 10px; border-radius:10px;">${p.category}</span>
            <img src="${p.img}" onerror="this.src='https://via.placeholder.com/400x300?text=Product'">
            <h3>${p.title}</h3>
            <div class="price">$ ${p.price}</div>
            <button class="add-btn" onclick="addToCart(${p.id})">إضافة للعربة</button>
        </div>
    `).join('');
}

function handleSearch() {
    const term = document.getElementById('searchInput').value.toLowerCase().trim();
    const filtered = products.filter(p => p.title.toLowerCase().includes(term));
    renderProducts(filtered);
}

function filterByCategory(cat) {
    if (cat === 'الكل') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === cat);
        renderProducts(filtered);
    }
}

function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('open');
    showCartItems();
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    document.getElementById('cartCount').innerText = cart.length;
    alert(`تمت إضافة ${product.title} بنجاح!`);
}

function showCartItems() {
    const container = document.getElementById('cartItems');
    let total = 0;
    container.innerHTML = cart.map(item => {
        total += item.price;
        return `<div style="display:flex; justify-content:space-between; padding:10px; border-bottom:1px solid #ddd;">
            <span>${item.title}</span><b>$${item.price}</b>
        </div>`;
    }).join('');
    document.getElementById('totalPrice').innerText = total;
}

window.onload = () => renderProducts(products);