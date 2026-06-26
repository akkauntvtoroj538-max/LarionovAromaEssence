import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import OilGallery from './components/OilGallery';
import HowToUse from './components/HowToUse';
import Diffusers from './components/Diffusers';
import About from './components/About';
import Reviews from './components/Reviews';
import Consultation from './components/Consultation';
import RecentlyViewed from './components/RecentlyViewed';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';
import { NotificationProvider } from './context/NotificationContext';

function AppContent() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Анимация при скролле
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Загрузка корзины
  useEffect(() => {
    const savedCart = localStorage.getItem('aromaCart');
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  // Сохранение корзины
  useEffect(() => {
    localStorage.setItem('aromaCart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const clearCart = () => setCart([]);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div>
      <Header cartCount={cartCount} onCartOpen={() => setIsCartOpen(true)} />
      <Hero />
      <OilGallery onAddToCart={addToCart} />
      <RecentlyViewed />
      <HowToUse />
      <Diffusers onAddToCart={addToCart} />
      <About />
      <Reviews />
      <Consultation />
      <Footer />
      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onAddToCart={addToCart}
        onRemoveFromCart={removeFromCart}
        onUpdateQuantity={updateQuantity}
        onClearCart={clearCart}
      />
    </div>
  );
}

function App() {
  return (
    <NotificationProvider>
      <AppContent />
    </NotificationProvider>
  );
}

export default App;