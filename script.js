const menuItems = [
    { id: 1, name: "Фирменные крылышки", category: "chicken", price: 450, desc: "Хрустящая корочка по секретному рецепту. (баскет)" },
    { id: 2, name: "Бургер «Альбукерке»", category: "chicken", price: 379, desc: "Сочное филе, свежие овощи и фирменный соус" },
    { id: 3, name: "Чикенбургер", category: "chicken", price: 249, desc: "Чикенбурбе" },
    { id: 4, name: "Техасские наггетсы", category: "sides", price: 199, desc: "Свежие ковбойские наггетсы прямиком из Техаса! (9 шт.)"},
    { id: 5, name: "Картофель по-деревенски", category: "sides", price: 199, desc: "С ароматными специями и морской солью. (10 шт.)" },
    { id: 6, name: "Домашний лимонад", category: "drinks", price: 150, desc: "Освежающий цитрусовый вкус (1&nbsp;л.)" },
    { id: 7, name: "Уолтер Кола", category: "drinks", price: 150, desc: "Холодная кола со вкусом леденцов. (1 л.)" }
];

let cart = [];
let logoClicks = 0;

const menuContainer = document.getElementById("menu-container");
const cartList = document.getElementById("cart-list");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

function renderMenu(category = "all") {
    menuContainer.innerHTML = "";
    
    const filtered = category === "all" 
        ? menuItems 
        : menuItems.filter(item => item.category === category);

    filtered.forEach(item => {
        const card = document.createElement("div");
        card.className = "menu-card";
        card.innerHTML = `
            <h3>${item.name}</h3>
            <p>${item.desc}</p>
            <strong>${item.price} ₽</strong>
            <button onclick="addToCart(${item.id})">Добавить в заказ</button>
        `;
        menuContainer.appendChild(card);
    });
}
function addToCart(id) {
    const product = menuItems.find(item => item.id === id);
    cart.push(product);
    updateCartUI();
}

function updateCartUI() {
    cartList.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        const li = document.createElement("li");
        li.innerHTML = `${item.name} — ${item.price} ₽ <button onclick="removeFromCart(${index})">✖</button>`;
        cartList.appendChild(li);
    });

    cartCount.textContent = cart.length;
    cartTotal.textContent = total;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => renderMenu(btn.dataset.category));
});

document.getElementById("checkout-btn").addEventListener("click", () => {
    if (cart.length === 0) return alert("Корзина пуста!");
    alert("Ваш заказ передан на кухню. Благодарим за визит в Los Pollos Hermanos!");
    cart = [];
    updateCartUI();
});

document.getElementById("brand-logo").addEventListener("click", () => {
    logoClicks++;
    if (logoClicks === 5) {
        document.getElementById("secret-panel").style.display = "block";
        document.body.classList.add("secret-mode");
        alert("Доступ разрешен. Добро пожаловать в распределительный центр.");
    }
});

renderMenu();
