import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';
import './products.js';

function mountReactApp() {
  const cartRoot = document.getElementById('cart-root');
  
  if (cartRoot) {
    const root = createRoot(cartRoot);
    root.render(<App />);
  }
  
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountReactApp);
} else {
  mountReactApp();
}
