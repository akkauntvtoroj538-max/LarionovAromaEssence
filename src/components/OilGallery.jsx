import { oils } from '../data/oils';
import { Sparkles, ShoppingBag } from 'lucide-react';

const OilGallery = ({ onAddToCart }) => {
  // Функция сохранения просмотренного товара в localStorage
  const saveToRecentlyViewed = (product) => {
    const viewed = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
    // Удаляем дубликаты (если товар уже есть в списке)
    const filtered = viewed.filter(item => item.id !== product.id);
    // Добавляем новый товар в начало массива
    const updated = [{ ...product, viewedAt: Date.now() }, ...filtered];
    // Оставляем только последние 10 товаров
    const limited = updated.slice(0, 10);
    localStorage.setItem('recentlyViewed', JSON.stringify(limited));
  };

  return (
    <section id="oils" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <div className="inline-block px-4 py-1 border border-mint-pale/50 rounded-full mb-4">
            <span className="text-mint-light text-xs tracking-widest">ЭФИРНЫЕ МАСЛА</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-dark mb-4">Наши ароматы</h2>
          <p className="text-warm-gray max-w-2xl mx-auto">Каждое масло — это уникальный дар природы, созданный для вашего благополучия</p>
        </div>

        <div className="space-y-16">
          {oils.map((oil, idx) => (
            <div 
              key={oil.id} 
              className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-10 items-center reveal`}
              style={{ transitionDelay: `${idx * 0.1}s` }}
            >
              {/* Картинка с onClick для сохранения просмотра */}
              <div 
                className="md:w-1/2 cursor-pointer"
                onClick={() => saveToRecentlyViewed(oil)}
              >
                <div className="relative rounded-2xl overflow-hidden shadow-xl group">
                  <img 
                    src={oil.image} 
                    alt={oil.name} 
                    className="w-full h-72 object-cover group-hover:scale-105 transition duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-mint/20 to-transparent"></div>
                </div>
              </div>
              <div className="md:w-1/2 text-center md:text-left">
                <h3 className="font-serif text-3xl md:text-4xl text-dark mb-2" style={{ color: oil.color }}>
                  {oil.name}
                </h3>
                <p className="text-warm-gray text-lg leading-relaxed mb-4">{oil.description}</p>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-4">
                  {oil.benefits.map((benefit, i) => (
                    <span key={i} className="px-3 py-1 bg-mint-pale/30 rounded-full text-sm text-mint-light flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> {benefit}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4 justify-center md:justify-start">
                  <span className="text-xl font-bold text-mint">{oil.price || 890} ₽</span>
                  <button 
                    onClick={() => onAddToCart({ ...oil, price: oil.price || 890 })}
                    className="bg-mint hover:bg-mint-light text-white px-6 py-2 rounded-full transition flex items-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" /> В корзину
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OilGallery;