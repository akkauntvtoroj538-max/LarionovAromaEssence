import { Sparkles, ShoppingBag } from 'lucide-react';

const diffusers = [
  { id: 101, name: 'Диффузор "Капля"', description: 'Минималистичный дизайн, идеально подходит для небольших помещений. Тихо работает до 8 часов.', image: 'https://avatars.mds.yandex.net/i?id=91357b14dcc692f6182829f707a9b55a91066cdb-12587729-images-thumbs&n=13', price: 2990, color: '#95D5B2', volume: '300 мл', time: '8 часов' },
  { id: 102, name: 'Диффузор "Кристалл"', description: 'Стеклянный корпус с подсветкой. Создаёт мягкий, рассеянный свет и тонкий аромат.', image: 'https://avatars.mds.yandex.net/i?id=99a3a3cc2895c9e83536acf2b4deda5b89cb2974-5869826-images-thumbs&n=13', price: 4990, color: '#B8A9C9', volume: '400 мл', time: '10 часов' },
  { id: 103, name: 'Диффузор "Мини"', description: 'Компактный диффузор для офиса или спальни. Работает бесшумно и потребляет мало энергии.', image: 'https://avatars.mds.yandex.net/i?id=683c0739fa9aac7c22c26b578fcce7b2354b04e0-4076029-images-thumbs&n=13', price: 1990, color: '#D4A373', volume: '150 мл', time: '5 часов' },
  { id: 104, name: 'Диффузор "Люкс"', description: 'Премиум-диффузор с ультразвуковой технологией. Равномерно распределяет аромат по всей комнате.', image: 'https://avatars.mds.yandex.net/i?id=3c5d8bf9978fa56301df41dc09ccce45ae4d60f8-5666076-images-thumbs&n=13', price: 7990, color: '#2D6A4F', volume: '500 мл', time: '12 часов' },
  { id: 105, name: 'Диффузор "Керамика"', description: 'Ручная работа из натуральной керамики. Сохраняет тепло аромата и долго держит запах.', image: 'https://avatars.mds.yandex.net/i?id=90d34438bbd4718ed977f9cd9dc73cd38c443f2b-5666317-images-thumbs&n=13', price: 6490, color: '#40916C', volume: '350 мл', time: '9 часов' }
];

const Diffusers = ({ onAddToCart }) => {
  return (
    <section id="diffusers" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <div className="inline-block px-4 py-1 border border-mint-pale/50 rounded-full mb-4">
            <span className="text-mint-light text-xs tracking-widest">ДИФФУЗОРЫ</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-dark mb-4">Создайте свою атмосферу</h2>
          <p className="text-warm-gray max-w-2xl mx-auto">Качественные ультразвуковые диффузоры для идеальной ароматерапии</p>
        </div>

        <div className="space-y-16">
          {diffusers.map((diffuser, idx) => (
            <div 
              key={diffuser.id} 
              className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-10 items-center reveal`}
              style={{ transitionDelay: `${idx * 0.1}s` }}
            >
              <div className="md:w-1/2">
                <div className="relative rounded-2xl overflow-hidden shadow-xl group">
                  <img src={diffuser.image} alt={diffuser.name} className="w-full h-64 object-cover group-hover:scale-105 transition duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-mint/10 to-transparent"></div>
                </div>
              </div>
              <div className="md:w-1/2 text-center md:text-left">
                <h3 className="font-serif text-3xl md:text-4xl text-dark mb-2" style={{ color: diffuser.color }}>
                  {diffuser.name}
                </h3>
                <p className="text-warm-gray text-lg leading-relaxed mb-4">{diffuser.description}</p>
                <div className="flex flex-wrap gap-4 justify-center md:justify-start mb-4">
                  <span className="px-3 py-1 bg-mint-pale/20 rounded-full text-sm text-mint-light flex items-center gap-1">
                    💧 {diffuser.volume}
                  </span>
                  <span className="px-3 py-1 bg-mint-pale/20 rounded-full text-sm text-mint-light flex items-center gap-1">
                    ⏱️ {diffuser.time}
                  </span>
                </div>
                <div className="flex items-center gap-4 justify-center md:justify-start">
                  <span className="text-2xl font-bold text-mint">{diffuser.price.toLocaleString()} ₽</span>
                  <button 
                    onClick={() => onAddToCart(diffuser)}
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

export default Diffusers;