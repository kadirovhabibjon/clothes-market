import { useState, useEffect } from 'react';

function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  const [isAnimating, setIsAnimating] = useState(false);
  
  useEffect(() => {
    if (isAnimating) {
      const timer = setTimeout(() => {
        setIsAnimating(false);
      }, 300);
      
      return () => clear
      Timeout(timer);
    }
  }, [isAnimating]);
  
  const handleIncrease = () => {
    setIsAnimating(true);
    onIncrease(item.id);
  };
  
  const handleDecrease = () => {
    setIsAnimating(true);
    onDecrease(item.id);
  };
  
  const handleRemove = () => {
    onRemove(item.id);
  };
  
  const itemTotal = (item.price * item.quantity).toFixed(2);
  
  return (
    <div 
      className={`cart-item ${isAnimating ? 'cart-item--animating' : ''}`}
      role="listitem"
    >
      <div className="cart-item__image-wrapper">
        <img 
          className="cart-item__image"
          src={item.image} 
          alt={item.title}
          loading="lazy"
        />
      </div>
      
      <div className="cart-item__details">
        <h4 className="cart-item__title" title={item.title}>
          {item.title}
        </h4>
        <p className="cart-item__price">
          ${item.price.toFixed(2)} × {item.quantity} = ${itemTotal}
        </p>
        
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
