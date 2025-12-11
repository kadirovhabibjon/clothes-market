const API_URL = 'https://fakestoreapi.com/products';
const CART_KEY = 'mini_cart';

function getCartFromStorage() {
  try {
    const cart = localStorage.getItem(CART_KEY);
    return cart ? JSON.parse(cart) : [];
  } catch (error) {
    return [];
  }
}


function saveCartToStorage(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    window.dispatchEvent(
      new CustomEvent('mini-cart-updated', {
        detail: { cart }
      })
    );
  } catch (error) {}
}

function addToCart(product) {
  const cart = getCartFromStorage();
  const existingIndex = cart.findIndex(item => item.id === product.id);
  
  if (existingIndex > -1) {
    cart[existingIndex].quantity += 1;
  } else {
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
  
  const addButton = card.querySelector('.product-card__btn');
  addButton.addEventListener('click', () => {
    addToCart(product);
    addButton.textContent = 'Qo\'shildi ✓';
    addButton.classList.add('product-card__btn--added');
    
    setTimeout(() => {
      addButton.textContent = 'Savatga qo\'shish';
      addButton.classList.remove('product-card__btn--added');
    }, 1500);
  });
  
  return card;
}

function showError(container, message) {
  container.innerHTML = `
    <div class="error-message" role="alert">
      <p><strong>n/a</strong></p>
      <p>${message}</p>
    </div>
  `;
}

async function loadProducts(containerId) {
  const container = document.getElementById(containerId);
  
  if (!container) {
    return;
  }
  
  try {
    const response = await fetch(API_URL);
    
    if (!response.ok) {
      throw new Error(`HTTP xato: ${response.status}`);
    }
    
    const products = await response.json();
    container.innerHTML = '';
    
    if (!products || products.length === 0) {
      showError(container, 'Mahsulotlar topilmadi');
      return;
    }
    
    products.forEach(product => {
      const card = createProductCard(product);
      container.appendChild(card);
    });
    
  } catch (error) {
    showError(container, 'Mahsulotlarni yuklashda xatolik yuz berdi. Iltimos, qaytadan urinib ko\'ring.');
  }
}

function initProducts() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      loadProducts('products-container');
    });
  } else {
    loadProducts('products-container');
  }
}

export { initProducts, addToCart, getCartFromStorage, saveCartToStorage, CART_KEY };

initProducts();
