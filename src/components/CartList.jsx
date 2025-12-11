/**
 * CartList Component - React
 * Savat ro'yxati va umumiy hisob
 * useState va useEffect ishlatilishi MAJBURIY
 */

import { useState, useEffect } from 'react';
import CartItem from './CartItem';

// localStorage kaliti
const CART_KEY = 'mini_cart';

/**
 * Savat ro'yxati komponenti
 */
function CartList() {
  // Savat holati - useState MAJBURIY
  const [cart, setCart] = useState([]);
  
  /**
   * LocalStorage dan savatni yuklash - useEffect MAJBURIY
   */
  useEffect(() => {
    // Boshlang'ich yuklash
    loadCartFromStorage();
    
    /**
     * Custom event listener - Vanilla JS dan kelgan yangilanishlar
     * @param {CustomEvent} event - mini-cart-updated hodisasi
     */
    const handleCartUpdate = (event) => {
      if (event.detail && event.detail.cart) {
        setCart(event.detail.cart);
      }
    };
    
    /**
     * Storage event listener - boshqa tablardan kelgan o'zgarishlar
     * @param {StorageEvent} event - storage hodisasi
     */
    const handleStorageChange = (event) => {
      if (event.key === CART_KEY) {
        loadCartFromStorage();
      }
    };
    
    // Event listenerlarni qo'shish
    window.addEventListener('mini-cart-updated', handleCartUpdate);
    window.addEventListener('storage', handleStorageChange);
    
    // Cleanup - komponent unmount bo'lganda
    return () => {
      window.removeEventListener('mini-cart-updated', handleCartUpdate);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []); // Bo'sh dependency array - faqat mount/unmount da ishlaydi
  
  /**
   * LocalStorage dan savatni o'qish
   */
  const loadCartFromStorage = () => {
    try {
      const savedCart = localStorage.getItem(CART_KEY);
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch (error) {
      console.error('Savatni yuklashda xato:', error);
      setCart([]);
    }
  };
  
  /**
   * Savatni localStorage ga saqlash - useEffect MAJBURIY
   */
  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error('Savatni saqlashda xato:', error);
    }
  }, [cart]); // cart o'zgarganda ishlaydi
  
  /**
   * Mahsulot miqdorini oshirish
   * @param {number} productId - Mahsulot ID
   */
  const handleIncrease = (productId) => {
    setCart(prevCart => 
      prevCart.map(item => 
        item.id === productId 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };
  
  /**
   * Mahsulot miqdorini kamaytirish
   * @param {number} productId - Mahsulot ID
   */
  const handleDecrease = (productId) => {
    setCart(prevCart => 
      prevCart.map(item => {
        if (item.id === productId) {
          // Agar miqdor 1 dan katta bo'lsa, kamaytirish
          if (item.quantity > 1) {
            return { ...item, quantity: item.quantity - 1 };
          }
          // Agar 1 bo'lsa, o'zgarmasdan qoldirish (o'chirish alohida tugma)
          return item;
        }
        return item;
      })
    );
  };
  
  /**
   * Mahsulotni savatdan butunlay o'chirish
   * @param {number} productId - Mahsulot ID
   */
  const handleRemove = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };
  
  /**
   * Umumiy mahsulotlar sonini hisoblash
   * @returns {number} Jami mahsulotlar soni
   */
  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };
  
  /**
   * Umumiy summani hisoblash
   * @returns {string} Jami summa (formatlangan)
   */
  const getTotalPrice = () => {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    return total.toFixed(2);
  };
  
  // Savat bo'sh bo'lsa
  if (cart.length === 0) {
    return (
      <div className="cart-empty" role="status" aria-live="polite">
        <div className="cart-empty__icon" aria-hidden="true">🛒</div>
        <p className="cart-empty__text">Savatingiz bo'sh</p>
        <p className="cart-empty__text">Mahsulot qo'shish uchun "Savatga qo'shish" tugmasini bosing</p>
      </div>
    );
  }
  
  return (
    <div className="cart-container">
      {/* Savat ro'yxati */}
      <div className="cart-list" role="list" aria-label="Savat mahsulotlari">
        {cart.map(item => (
          <CartItem
            key={item.id}
            item={item}
            onIncrease={handleIncrease}
            onDecrease={handleDecrease}
            onRemove={handleRemove}
          />
        ))}
      </div>
      
      {/* Savat xulosasi */}
      <div className="cart-summary" aria-label="Savat xulosasi">
        <div className="cart-summary__row">
          <span className="cart-summary__label">Mahsulotlar soni:</span>
          <span className="cart-summary__value">{getTotalItems()} dona</span>
        </div>
        
        <div className="cart-summary__total">
          <span className="cart-summary__total-label">Jami summa:</span>
          <span className="cart-summary__total-value">${getTotalPrice()}</span>
        </div>
      </div>
    </div>
  );
}

export default CartList;
