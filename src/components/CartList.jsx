import { useState, useEffect } from 'react';
import CartItem from './CartItem';

const CART_KEY = 'mini_cart';

function CartList() {
  const [cart, setCart] = useState([]);
  
  useEffect(() => {
    loadCartFromStorage();
    
    const handleCartUpdate = (event) => {
      if (event.detail && event.detail.cart) {
        setCart(event.detail.cart);
      }
    };
    
    const handleStorageChange = (event) => {
      if (event.key === CART_KEY) {
        loadCartFromStorage();
      }
    };
    
    window.addEventListener('mini-cart-updated', handleCartUpdate);
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('mini-cart-updated', handleCartUpdate);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);
  
  const loadCartFromStorage = () => {
    try {
      const savedCart = localStorage.getItem(CART_KEY);
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch (error) {
      setCart([]);
    }
  };
  
  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {}
  }, [cart]);
  
  const handleIncrease = (productId) => {
    setCart(prevCart => 
      prevCart.map(item => 
        item.id === productId 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };
  
  const handleDecrease = (productId) => {
    setCart(prevCart => 
      prevCart.map(item => {
        if (item.id === productId) {
          if (item.quantity > 1) {
            return { ...item, quantity: item.quantity - 1 };
          }
          return item;
        }
        return item;
      })
    );
  };
  
  const handleRemove = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };
  
  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };
  
  const getTotalPrice = () => {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    return total.toFixed(2);
  };
  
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
