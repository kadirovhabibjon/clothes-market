/**
 * Main Entry Point
 * React va Vanilla JS modullarini birlashtirish
 */

import { createRoot } from 'react-dom/client';
import App from './App.jsx';

// Stillarni import qilish
import './styles.css';

// Vanilla JS products modulini import qilish
// Bu modul o'z-o'zini ishga tushiradi
import './products.js';

/**
 * React ilovasini #cart-root ga mount qilish
 */
function mountReactApp() {
  const cartRoot = document.getElementById('cart-root');
  
  if (cartRoot) {
    const root = createRoot(cartRoot);
    root.render(<App />);
    console.log('React Cart komponenti muvaffaqiyatli mount qilindi');
  } else {
    console.error('cart-root elementi topilmadi');
  }
}

// DOM to'liq yuklanganidan keyin React ni mount qilish
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountReactApp);
} else {
  mountReactApp();
}
