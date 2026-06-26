import { useState, useEffect } from 'react';

const RecentlyViewed = () => {
  const [viewedProducts, setViewedProducts] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('recentlyViewed');
    if (saved) {
      setViewedProducts(JSON.parse(saved));
    }

    // Слушаем изменения в localStorage (из других вкладок)
    const handleStorageChange = (e) => {
      if (e.key === 'recentlyViewed') {
        setViewedProducts(JSON.parse(e.newValue || '[]'));
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  if (viewedProducts.length === 0) return null;

  return (
    <section className="py-16 bg-mint-pale/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-2xl">👁️</span>
          <h2 className="font-serif text-2xl md:text-3xl text-dark">Недавно просмотренные</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {viewedProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
              <img src={product.image} alt={product.name} className="w-full h-32 object-cover" />
              <div className="p-3">
                <h4 className="text-sm font-medium text-dark truncate">{product.name}</h4>
                <p className="text-xs text-mint">{product.price?.toLocaleString() || 890} ₽</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentlyViewed;