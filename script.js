// --- КАРТИНКИ (Оставьте свои ссылки здесь) ---
const backgroundImages = {
    calm: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=1600&q=80', 
    moderate: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1600&q=80',
    energetic: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=1600&q=80'
};

const themeToggleBtn = document.getElementById('theme-toggle-btn');
const moodButtons = document.querySelectorAll('.mood-btn');
const liveBackground = document.getElementById('live-background');
const body = document.body;

// --- ПЕРЕМЕННЫЕ КОРЗИНЫ ---
let cart = []; // Массив, где хранятся товары
const cartCountElement = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const openCartBtn = document.getElementById('open-cart-btn');
const closeModalSpan = document.querySelector('.close-modal');
const cartItemsContainer = document.getElementById('cart-items-container');
const totalPriceElement = document.getElementById('total-price');
const checkoutBtn = document.getElementById('checkout-btn');
const buyButtons = document.querySelectorAll('.buy-btn');

// --- ЛОГИКА ТЕМЫ И НАСТРОЕНИЯ (Старая часть) ---
themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    themeToggleBtn.textContent = body.classList.contains('dark-theme') ? '☀️ Светлая' : '🌙 Темная';
});

moodButtons.forEach(button => {
    button.addEventListener('click', () => {
        const selectedMood = button.getAttribute('data-mood');
        body.classList.remove('mood-calm', 'mood-moderate', 'mood-energetic');
        body.classList.add(`mood-${selectedMood}`);
        moodButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        liveBackground.style.backgroundImage = `url('${backgroundImages[selectedMood]}')`;
    });
});

function setMoodBackground(mood) {
    liveBackground.style.backgroundImage = `url('${backgroundImages[mood]}')`;
}
setMoodBackground('moderate');

// --- ЛОГИКА КОРЗИНЫ (Новая часть) ---

// 1. Добавление в корзину
buyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const name = btn.getAttribute('data-name');
        const price = parseInt(btn.getAttribute('data-price'));

        // Добавляем товар в массив
        cart.push({ name, price });
        
        // Обновляем счетчик
        updateCartCount();
        
        // Небольшая анимация кнопки при нажатии
        const originalText = btn.textContent;
        btn.textContent = "Добавлено!";
        btn.style.background = "#28a745"; // Зеленый цвет
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = ""; // Возвращаем цвет
        }, 1000);
    });
});

function updateCartCount() {
    cartCountElement.textContent = cart.length;
}

// 2. Открытие/Закрытие модального окна
openCartBtn.addEventListener('click', () => {
    renderCartItems(); // Сначала отрисовываем список
    cartModal.classList.remove('hidden');
    cartModal.classList.add('visible');
    cartModal.style.display = 'flex';
});

closeModalSpan.addEventListener('click', () => {
    cartModal.classList.remove('visible');
    cartModal.classList.add('hidden');
    cartModal.style.display = 'none';
});

// Закрытие при клике вне окна
window.onclick = function(event) {
    if (event.target == cartModal) {
        cartModal.classList.remove('visible');
        cartModal.classList.add('hidden');
        cartModal.style.display = 'none';
    }
}

// 3. Отрисовка товаров внутри корзины
function renderCartItems() {
    cartItemsContainer.innerHTML = ''; // Очищаем старое
    let total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Ваша корзина пуста :(</p>';
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            const itemElement = document.createElement('div');
            itemElement.classList.add('cart-item');
            itemElement.innerHTML = `
                <span>${item.name}</span>
                <span>${item.price} ₽</span>
            `;
            cartItemsContainer.appendChild(itemElement);
        });
    }
    totalPriceElement.textContent = total;
}

// 4. Оплата (Имитация)
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert("Сначала добавьте товары в корзину!");
        return;
    }
    
    // Имитация процесса
    const confirmPayment = confirm(`Сумма к оплате: ${totalPriceElement.textContent} ₽. Оплатить?`);
    
    if (confirmPayment) {
        alert("Спасибо за покупку! Ваш заказ успешно оформлен.");
        cart = []; // Очищаем корзину
        updateCartCount();
        cartModal.style.display = 'none'; // Закрываем окно
    }
});