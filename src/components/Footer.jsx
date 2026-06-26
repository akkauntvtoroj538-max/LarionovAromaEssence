import { Heart, Instagram, Send, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="footer" className="bg-dark text-white/80 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <p className="font-serif text-2xl text-gold mb-4">Aroma<span className="text-mint-pale">Essence</span></p>
            <p className="text-sm text-white/50">Природная сила для вашей гармонии</p>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4">Масла</h4>
            <ul className="space-y-2 text-sm text-white/50">
              <li><a href="#oils" className="hover:text-mint-pale transition">Все масла</a></li>
              <li><a href="#oils" className="hover:text-mint-pale transition">Для сна</a></li>
              <li><a href="#oils" className="hover:text-mint-pale transition">Для энергии</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4">Контакты</h4>
            <ul className="space-y-2 text-sm text-white/50">
              <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> +7 (800) 555-01-01</li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> info@aromaessence.ru</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Москва, ул. Ароматная, 15</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4">Мы в соцсетях</h4>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-mint-pale/30 transition"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-mint-pale/30 transition"><Send className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 text-center text-xs text-white/30">
          <p>Сделано с <Heart className="w-3 h-3 inline text-mint-pale" /> для ценителей ароматерапии</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;