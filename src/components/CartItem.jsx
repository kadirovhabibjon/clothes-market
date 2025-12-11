/**
 * CartItem Component - React
 * Savatdagi bitta mahsulotni ko'rsatish
 * useState va useEffect ishlatilishi MAJBURIY
 */

import { useState, useEffect } from 'react';

/**
 * Savat elementi komponenti
 * @param {Object} props - Komponent xususiyatlari
 * @param {Object} props.item - Mahsulot ma'lumotlari
 * @param {Function} props.onIncrease - Miqdorni oshirish funksiyasi
 * @param {Function} props.onDecrease - Miqdorni kamaytirish funksiyasi
 * @param {Function} props.onRemove - Mahsulotni o'chirish funksiyasi
 */
function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  // Animatsiya holati - useState MAJBURIY
  const [isAnimating, setIsAnimating] = useState(false);
  
  // Animatsiya uchun useEffect - useEffect MAJBURIY
  useEffect(() => {
    if (isAnimating) {
      const timer = setTimeout(() => {
        setIsAnimating(false);
      }, 300);
      
      // Cleanup funksiya
      return () => clearTimeout(timer);
    }
  }, [isAnimating]);
  
  /**
   * Miqdorni oshirish
   */
  const handleIncrease = () => {
    setIsAnimating(true);
    onIncrease(item.id);
  };
  
  /**
   * Miqdorni kamaytirish
   */
  const handleDecrease = () => {
    setIsAnimating(true);
    onDecrease(item.id);
  };
  
  /**
   * Mahsulotni savatdan o'chirish
   */
  const handleRemove = () => {
    onRemove(item.id);
  };
  
  // Umumiy narx hisobi
  const itemTotal = (item.price * item.quantity).toFixed(2);
  
  return (
    <div 
      className={`cart-item ${isAnimating ? 'cart-item--animating' : ''}`}
      role="listitem"
    >
      {/* Mahsulot rasmi */}
      <div className="cart-item__image-wrapper">
        <img 
          className="cart-item__image"
          src={item.image} 
          alt={item.title}
          loading="lazy"
        />
      </div>
      
      {/* Mahsulot tafsilotlari */}
      <div className="cart-item__details">
        <h4 className="cart-item__title" title={item.title}>
          {item.title}
        </h4>
        <p className="cart-item__price">
          ${item.price.toFixed(2)} × {item.quantity} = ${itemTotal}
        </p>
        
        {/* Miqdor boshqaruvi */}
        <div className="cart-item__controls">
          <button
            className="cart-item__qty-btn cart-item__qty-btn--decrease"
            type="button"
            onClick={handleDecrease}
            aria-label={`${item.title} miqdorini kamaytirish`}
          >
            −
          </button>
          
          <span className="cart-item__qty" aria-label={`Miqdor: ${item.quantity}`}>
            {item.quantity}
          </span>
          
          <button
            className="cart-item__qty-btn cart-item__qty-btn--increase"
            type="button"
            onClick={handleIncrease}
            aria-label={`${item.title} miqdorini oshirish`}
          >
            +
          </button>
          
          <button
            className="cart-item__remove"
            type="button"
            onClick={handleRemove}
            aria-label={`${item.title}ni savatdan o'chirish`}
          >
            O'chirish
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
