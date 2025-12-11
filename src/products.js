/**
 * Products Module - Vanilla JavaScript
 * FakeStore API dan mahsulotlarni yuklash va ko'rsatish
 * React ISHLATILMAYDI - faqat DOM manipulation
 */

// API URL
const API_URL = 'https://fakestoreapi.com/products';

// localStorage kaliti
const CART_KEY = 'mini_cart';

/**
 * LocalStorage dan savatni olish
 * @returns {Array} Savat mahsulotlari
 */
function getCartFromStorage() {
  try {
    const cart = localStorage.getItem(CART_KEY);
    return cart ? JSON.parse(cart) : [];
  } catch (error) {
    console.error('Savatni o\'qishda xato:', error);
    return [];
  }
}

/**
 * Savatni localStorage ga saqlash va event yuborish
 * @param {Array} cart - Savat mahsulotlari
 */
function saveCartToStorage(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    
    // React komponenti uchun custom event yuborish
    window.dispatchEvent(
      new CustomEvent('mini-cart-updated', {
        detail: { cart }
      })
    );
  } catch (error) {
    console.error('Savatni saqlashda xato:', error);
  }
}

/**
 * Mahsulotni savatga qo'shish
 * @param {Object} product - Qo'shiladigan mahsulot
 */
function addToCart(product) {
  const cart = getCartFromStorage();
  
  // Mahsulot savatda borligini tekshirish
  const existingIndex = cart.findIndex(item => item.id === product.id);
  
  if (existingIndex > -1) {
    // Mavjud bo'lsa, miqdorni oshirish
    cart[existingIndex].quantity += 1;
  } else {
    // Yangi mahsulot qo'shish
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }
  
  saveCartToStorage(cart);
}

/**
 * Mahsulot kartochkasini yaratish
 * @param {Object} product - Mahsulot ma'lumotlari
 * @returns {HTMLElement} Kartochka elementi
 */
function createProductCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card';
  card.setAttribute('data-product-id', product.id);
  
  card.innerHTML = `
    <div class="product-card__image-wrapper">
      <img 
        class="product-card__image" 
        src="${product.image}" 
        alt="${product.title}"
        loading="lazy"
      />
    </div>
    <h3 class="product-card__title">${product.title}</h3>
    <p class="product-card__price">$${product.price.toFixed(2)}</p>
    <button 
      class="product-card__btn" 
      type="button"
      aria-label="Savatga qo'shish: ${product.title}"
    >
      Savatga qo'shish
    </button>
  `;
  
  // Add to cart tugmasi uchun event listener
  const addButton = card.querySelector('.product-card__btn');
  addButton.addEventListener('click', () => {
    addToCart(product);
    
    // Visual feedback - tugma matni va rangini o'zgartirish
    addButton.textContent = 'Qo\'shildi ✓';
    addButton.classList.add('product-card__btn--added');
    
    // 1.5 soniyadan keyin asl holatiga qaytarish
    setTimeout(() => {
      addButton.textContent = 'Savatga qo\'shish';
      addButton.classList.remove('product-card__btn--added');
    }, 1500);
  });
  
  return card;
}

/**
 * Xato xabarini ko'rsatish
 * @param {HTMLElement} container - Konteyner element
 * @param {string} message - Xato xabari
 */
function showError(container, message) {
  container.innerHTML = `
    <div class="error-message" role="alert">
      <p><strong>n/a</strong></p>
      <p>${message}</p>
    </div>
  `;
}

/**
 * Mahsulotlarni yuklash va ko'rsatish
 * @param {string} containerId - Konteyner element ID
 */
async function loadProducts(containerId) {
  const container = document.getElementById(containerId);
  
  if (!container) {
    console.error(`Konteyner topilmadi: ${containerId}`);
    return;
  }
  
  try {
    // API dan ma'lumotlarni olish
    const response = await fetch(API_URL);
    
    if (!response.ok) {
      throw new Error(`HTTP xato: ${response.status}`);
    }
    
    const products = await response.json();
    
    // Konteynerni tozalash
    container.innerHTML = '';
    
    // Agar mahsulotlar bo'lmasa
    if (!products || products.length === 0) {
      showError(container, 'Mahsulotlar topilmadi');
      return;
    }
    
    // Har bir mahsulot uchun kartochka yaratish
    products.forEach(product => {
      const card = createProductCard(product);
      container.appendChild(card);
    });
    
  } catch (error) {
    console.error('Mahsulotlarni yuklashda xato:', error);
    showError(container, 'Mahsulotlarni yuklashda xatolik yuz berdi. Iltimos, qaytadan urinib ko\'ring.');
  }
}

/**
 * Modulni ishga tushirish
 */
function initProducts() {
  // DOM to'liq yuklanganidan keyin mahsulotlarni yuklash
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      loadProducts('products-container');
    });
  } else {
    loadProducts('products-container');
  }
}

// Eksport qilish
export { initProducts, addToCart, getCartFromStorage, saveCartToStorage, CART_KEY };

// Avtomatik ishga tushirish
initProducts();
