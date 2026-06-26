import { useState } from 'react';
import { Menu, X, ShoppingBag, Heart } from 'lucide-react';

const Header = ({ cartCount, onCartOpen }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Главная', href: '#hero' },
    { name: 'Масла', href: '#oils' },
    { name: 'Гид', href: '#how-to-use' },
    { name: 'Диффузоры', href: '#diffusers' },
    { name: 'О нас', href: '#about' },
    { name: 'Отзывы', href: '#reviews' },
    { name: 'Консультация', href: '#consultation' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-cream/90 backdrop-blur-md z-50 border-b border-mint-pale/30">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2">
          <span className="text-3xl">🌿</span>
          <span className="font-serif text-xl md:text-2xl font-semibold text-mint">
            Aroma<span className="text-gold">Essence</span>
          </span>
        </a>

        <nav className="hidden md:flex gap-6">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} className="text-warm-gray hover:text-mint transition text-sm tracking-wide">
              {link.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button className="relative p-2 hover:bg-mint-pale/30 rounded-full transition">
            <Heart className="w-5 h-5 text-warm-gray" />
          </button>
          <button 
            onClick={onCartOpen} 
            className="relative p-2 hover:bg-mint-pale/30 rounded-full transition"
          >
            <ShoppingBag className="w-5 h-5 text-warm-gray" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-mint text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-cream border-t border-mint-pale/30 p-6 flex flex-col gap-4">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} className="text-warm-gray hover:text-mint transition" onClick={() => setIsMenuOpen(false)}>
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;