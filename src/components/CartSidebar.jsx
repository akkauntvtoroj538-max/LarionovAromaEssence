import { useState, useEffect } from 'react';
import { X, Trash2, ShoppingBag, Plus, Minus } from 'lucide-react';

const CartSidebar = ({ isOpen, onClose, cart, onAddToCart, onRemoveFromCart, onUpdateQuantity, onClearCart }) => {
  const [showCheckout, setShowCheckout] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', address: '' });
  const [leaves, setLeaves] = useState([]);

  // Генерация летающих листочков при открытии корзины
  useEffect(() => {
    if (isOpen) {
      const floatingLeaves = [];
      for (let i = 0; i < 25; i++) {
        floatingLeaves.push({
          id: i,
          left: Math.random() * 100,
          delay: Math.random() * 3,
          duration: 4 + Math.random() * 4,
          size: 20 + Math.random() * 30,
          rotation: Math.random() * 360,
        });
      }
      setLeaves(floatingLeaves);
    } else {
      setLeaves([]);
    }
  }, [isOpen]);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = total >= 3000 ? 0 : 300;
  const final = total + delivery;

  const submitOrder = () => {
    if (!form.name || !form.phone || !form.address) {
      alert('Заполните все поля');
      return;
    }
    const order = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      customer: form,
      items: cart,
      total: final,
      delivery: delivery
    };
    const history = JSON.parse(localStorage.getItem('ordersHistory') || '[]');
    history.push(order);
    localStorage.setItem('ordersHistory', JSON.stringify(history));
    onClearCart();
    setShowCheckout(false);
    onClose();
    alert('Заказ оформлен! Мы свяжемся с вами.');
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Затемнение */}
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />

      {/* Летающие листочки 🌿 */}
      <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
        {leaves.map((leaf) => (
          <div
            key={leaf.id}
            className="absolute animate-float-leaf"
            style={{
              left: `${leaf.left}%`,
              bottom: '-50px',
              animationDelay: `${leaf.delay}s`,
              animationDuration: `${leaf.duration}s`,
              fontSize: `${leaf.size}px`,
              transform: `rotate(${leaf.rotation}deg)`,
            }}
          >
            🌿
          </div>
        ))}
      </div>

      {/* Боковая панель корзины */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-cream z-50 flex flex-col shadow-2xl transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-5 border-b border-mint-pale/30 flex justify-between items-center">
          <h2 className="text-xl font-serif text-dark flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-mint" /> Корзина
          </h2>
          <button onClick={onClose} className="text-warm-gray hover:text-mint transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <p className="text-center text-warm-gray py-12">Корзина пуста</p>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-4 pb-4 border-b border-mint-pale/20">
                <img src={item.image} className="w-20 h-20 object-cover rounded-lg" />
                <div className="flex-1">
                  <p className="font-medium text-dark">{item.name}</p>
                  <p className="text-sm text-mint">{item.price.toLocaleString()}₽</p>
                  <div className="flex items-center gap-3 mt-2">
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 border border-mint-pale rounded-full hover:border-mint transition">
                      <Minus className="w-3 h-3 mx-auto text-mint" />
                    </button>
                    <span className="text-sm text-dark">{item.quantity}</span>
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 border border-mint-pale rounded-full hover:border-mint transition">
                      <Plus className="w-3 h-3 mx-auto text-mint" />
                    </button>
                    <button onClick={() => onRemoveFromCart(item.id)} className="ml-auto text-warm-gray hover:text-red-500 transition">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-medium text-dark">{(item.price * item.quantity).toLocaleString()}₽</span>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-5 border-t border-mint-pale/30">
            <div className="flex justify-between mb-4">
              <span className="text-warm-gray">Итого</span>
              <span className="text-2xl font-bold text-mint">{final.toLocaleString()}₽</span>
            </div>
            {!showCheckout ? (
              <button onClick={() => setShowCheckout(true)} className="w-full bg-mint text-white py-3 rounded-full font-semibold hover:bg-mint-light transition">
                Оформить заказ
              </button>
            ) : (
              <div className="space-y-3">
                <input type="text" placeholder="Имя" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full bg-white border border-mint-pale/50 rounded-lg px-4 py-2 text-dark focus:outline-none focus:border-mint" />
                <input type="tel" placeholder="Телефон" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="w-full bg-white border border-mint-pale/50 rounded-lg px-4 py-2 text-dark focus:outline-none focus:border-mint" />
                <input type="text" placeholder="Адрес" value={form.address} onChange={e => setForm({...form, address: e.target.value})} className="w-full bg-white border border-mint-pale/50 rounded-lg px-4 py-2 text-dark focus:outline-none focus:border-mint" />
                <button onClick={submitOrder} className="w-full bg-mint text-white py-3 rounded-full font-semibold hover:bg-mint-light transition">
                  Подтвердить
                </button>
                <button onClick={() => setShowCheckout(false)} className="w-full text-warm-gray text-sm">Назад</button>
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        @keyframes floatLeaf {
          0% {
            transform: translateY(0) rotate(0deg) scale(1);
            opacity: 0.8;
          }
          100% {
            transform: translateY(-100vh) rotate(720deg) scale(1.5);
            opacity: 0;
          }
        }
        .animate-float-leaf {
          animation: floatLeaf 6s ease-in-out infinite;
        }
      `}</style>
    </>
  );
};

export default CartSidebar;