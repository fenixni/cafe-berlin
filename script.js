// Меню данные — исправлены цены, описания и картинки
const menuItems = [
    { name: "Caffè Crema", desc: "Sanfte Crema, vollmundig", price: "3,20", category: "coffee", img: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?w=300&h=200&fit=crop" },
    { name: "Cappuccino", desc: "Mit feinem Milchschaum", price: "3,50", category: "coffee", img: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?w=300&h=200&fit=crop" },
    { name: "Latte Macchiato", desc: "Drei Schichten – Kaffee, Milch, Schaum", price: "3,80", category: "coffee", img: "https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg?w=300&h=200&fit=crop" },
    { name: "Frühstücksbrett", desc: "Brötchen, Aufschnitt, Käse, Ei, Marmelade", price: "9,90", category: "breakfast", img: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?w=300&h=200&fit=crop" },
    { name: "Avocado Toast", desc: "Mit Rührei & Chili", price: "8,50", category: "breakfast", img: "https://images.pexels.com/photos/566566/pexels-photo-566566.jpeg?w=300&h=200&fit=crop" },
    { name: "Overnight Oats", desc: "Mit Beeren und Honig", price: "6,90", category: "breakfast", img: "https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?w=300&h=200&fit=crop" },
    { name: "New York Cheesecake", desc: "Cremig, mit Beerenkompott", price: "4,50", category: "cakes", img: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?w=300&h=200&fit=crop" },
    { name: "Schwarzwälder Kirschtorte", desc: "Klassiker mit Sahne", price: "4,20", category: "cakes", img: "https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?w=300&h=200&fit=crop" },
    { name: "Vegane Schokotorte", desc: "Zuckerfrei & glutenfrei", price: "4,80", category: "cakes", img: "https://images.pexels.com/photos/45202/brownie-dessert-cake-sweet-45202.jpeg?w=300&h=200&fit=crop" }
];

const menuGrid = document.getElementById('menuGrid');
const categoryBtns = document.querySelectorAll('.category-btn');

function renderMenu(category = 'all') {
    const filtered = category === 'all' ? menuItems : menuItems.filter(item => item.category === category);
    menuGrid.innerHTML = filtered.map(item => `
        <div class="menu-card">
            <img class="menu-img" src="${item.img}" alt="${item.name}" loading="lazy">
            <div class="menu-card-content">
                <h3>${item.name}</h3>
                <p>${item.desc}</p>
                <span class="menu-price">${item.price} €</span>
            </div>
        </div>
    `).join('');
}

categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const category = btn.getAttribute('data-category');
        renderMenu(category);
    });
});
renderMenu();

// Modal reservation
const reserveModal = document.getElementById('reserveModal');
const closeModalBtn = document.getElementById('closeReserveModal');
const openReserveBtn = document.getElementById('openReserveBtn');

function showModal() { reserveModal.style.display = 'flex'; }
function hideModal() { reserveModal.style.display = 'none'; }

openReserveBtn?.addEventListener('click', () => {
    document.getElementById('reservieren').scrollIntoView({ behavior: 'smooth' });
});

closeModalBtn?.addEventListener('click', hideModal);
window.addEventListener('click', (e) => {
    if (e.target === reserveModal) hideModal();
});

// Form submission
const reserveForm = document.getElementById('reserveForm');
if (reserveForm) {
    reserveForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('resName').value;
        const phone = document.getElementById('resPhone').value;
        const date = document.getElementById('resDate').value;
        const time = document.getElementById('resTime').value;
        const guests = document.getElementById('resGuests').value;
        const wishes = document.getElementById('resMessage').value;

        if (!name || !phone || !date || !time || !guests) {
            alert('Bitte fülle alle Felder aus.');
            return;
        }

        alert(`✅ Reservierungsanfrage gesendet!\n\nName: ${name}\nTel: ${phone}\nDatum: ${date} um ${time}\nGäste: ${guests}\nWünsche: ${wishes || '-'}\n\nWir melden uns innerhalb von 24 Stunden.`);
        reserveForm.reset();
        showModal();
    });
}