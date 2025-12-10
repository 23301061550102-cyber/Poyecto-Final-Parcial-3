// Base de datos de productos
const products = [
    {
        id: 1,
        name: "Laptop Gaming HP Pavilion",
        price: 899.99,
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=400&fit=crop",
        rating: 4.5,
        category: "Electrónica",
        deal: true
    },
    {
        id: 2,
        name: "Smartphone Samsung Galaxy S23",
        price: 749.99,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
        rating: 4.7,
        category: "Electrónica",
        deal: false
    },
    {
        id: 3,
        name: "Auriculares Sony WH-1000XM4",
        price: 299.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
        rating: 4.8,
        category: "Electrónica",
        deal: true
    },
    {
        id: 4,
        name: "Reloj Inteligente Apple Watch",
        price: 399.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w-400&h=400&fit=crop",
        rating: 4.6,
        category: "Electrónica",
        deal: false
    },
    {
        id: 5,
        name: "Libro: El Principito",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop",
        rating: 4.9,
        category: "Libros",
        deal: true
    },
    {
        id: 6,
        name: "Camiseta Casual Hombre",
        price: 24.99,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
        rating: 4.3,
        category: "Ropa",
        deal: false
    },
    {
        id: 7,
        name: "Juego de Sartenes Antiadherentes",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop",
        rating: 4.4,
        category: "Hogar",
        deal: true
    },
    {
        id: 8,
        name: "Balón de Fútbol Oficial",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=400&h=400&fit=crop",
        rating: 4.7,
        category: "Deportes",
        deal: false
    },
    {
        id: 9,
        name: "Consola PlayStation 5",
        price: 499.99,
        image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400&h=400&fit=crop",
        rating: 4.8,
        category: "Electrónica",
        deal: true
    },
    {
        id: 10,
        name: "Zapatillas Deportivas Nike",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
        rating: 4.5,
        category: "Ropa",
        deal: false
    },
    {
        id: 11,
        name: "Tablet iPad Pro 11''",
        price: 799.99,
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop",
        rating: 4.7,
        category: "Electrónica",
        deal: true
    },
    {
        id: 12,
        name: "Cámara Canon EOS R6",
        price: 2499.99,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop",
        rating: 4.9,
        category: "Electrónica",
        deal: false
    }
];

// Estado del carrito
let cart = [];
let cartCount = 0;
let cartTotal = 0;

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const dealsGrid = document.getElementById('dealsGrid');
const cartIcon = document.getElementById('cartIcon');
const cartModal = document.getElementById('cartModal');
const cartItems = document.getElementById('cartItems');
const cartTotalElement = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderDeals();
    setupEventListeners();
    updateCartCount();
});

// Renderizar productos
function renderProducts() {
    productsGrid.innerHTML = '';
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Renderizar ofertas
function renderDeals() {
    dealsGrid.innerHTML = '';
    const deals = products.filter(product => product.deal);
    deals.forEach(product => {
        const productCard = createProductCard(product);
        dealsGrid.appendChild(productCard);
    });
}

// Crear tarjeta de producto
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <h3 class="product-title">${product.name}</h3>
        <div class="product-rating">
            ${generateStars(product.rating)}
            <span>(${product.rating})</span>
        </div>
        <div class="product-price">$${product.price.toFixed(2)}</div>
        <button class="add-to-cart" data-id="${product.id}">
            Añadir al carrito
        </button>
    `;
    
    // Evento para añadir al carrito
    const addButton = card.querySelector('.add-to-cart');
    addButton.addEventListener('click', () => addToCart(product.id));
    
    return card;
}

// Generar estrellas de rating
function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Funciones del carrito
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCart();
    showNotification('Producto añadido al carrito');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

function updateCart() {
    // Actualizar contador
    cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    updateCartCount();
    
    // Actualizar total
    cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    
    // Actualizar modal si está abierto
    if (cartModal.style.display === 'block') {
        renderCartItems();
    }
}

function updateCartCount() {
    const cartCountElement = document.querySelector('.cart-count');
    cartCountElement.textContent = cartCount;
}

function renderCartItems() {
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>';
        cartTotalElement.textContent = '$0.00';
        return;
    }
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item-card';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: contain;">
            </div>
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>$${item.price.toFixed(2)}</p>
                <div class="cart-item-quantity">
                    <button class="quantity-btn minus" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn plus" data-id="${item.id}">+</button>
                </div>
                <button class="remove-item" data-id="${item.id}">Eliminar</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    cartTotalElement.textContent = `$${cartTotal.toFixed(2)}`;
    
    // Agregar event listeners a los botones del carrito
    document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
        btn.addEventListener('click', (e) => {
            updateQuantity(parseInt(e.target.dataset.id), -1);
        });
    });
    
    document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
        btn.addEventListener('click', (e) => {
            updateQuantity(parseInt(e.target.dataset.id), 1);
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            removeFromCart(parseInt(e.target.dataset.id));
        });
    });
}

// Funcionalidad del carrusel
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const totalSlides = slides.length;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(currentSlide);
}

// Configurar event listeners
function setupEventListeners() {
    // Carrito
    cartIcon.addEventListener('click', () => {
        cartModal.style.display = 'block';
        renderCartItems();
    });
    
    // Cerrar carrito
    document.querySelector('.close-cart').addEventListener('click', () => {
        cartModal.style.display = 'none';
    });
    
    // Cerrar modal al hacer clic fuera
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });
    
    // Checkout
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Tu carrito está vacío');
            return;
        }
        alert(`¡Compra realizada por $${cartTotal.toFixed(2)}!\nGracias por tu compra.`);
        cart = [];
        updateCart();
        cartModal.style.display = 'none';
    });
    
    // Carrusel
    document.querySelector('.carousel-btn.next').addEventListener('click', nextSlide);
    document.querySelector('.carousel-btn.prev').addEventListener('click', prevSlide);
    
    // Auto avanzar carrusel
    setInterval(nextSlide, 5000);
    
    // Búsqueda
    document.querySelector('.search-btn').addEventListener('click', performSearch);
    document.querySelector('.search-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

// Función de búsqueda
function performSearch() {
    const searchTerm = document.querySelector('.search-input').value.toLowerCase();
    const category = document.querySelector('.search-categories').value;
    
    let filteredProducts = products;
    
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(product => 
            product.name.toLowerCase().includes(searchTerm)
        );
    }
    
    if (category !== 'Todas las categorías') {
        filteredProducts = filteredProducts.filter(product => 
            product.category === category
        );
    }
    
    // Actualizar grid de productos
    productsGrid.innerHTML = '';
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<p class="no-results">No se encontraron productos</p>';
    } else {
        filteredProducts.forEach(product => {
            const productCard = createProductCard(product);
            productsGrid.appendChild(productCard);
        });
    }
}

// Notificaciones
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #232F3E;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 1001;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Añadir animaciones CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .no-results {
        grid-column: 1 / -1;
        text-align: center;
        padding: 40px;
        font-size: 18px;
        color: #666;
    }
`;
document.head.appendChild(style);