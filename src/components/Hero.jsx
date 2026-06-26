import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import FloatingParticles from './FloatingParticles';

const Hero = () => {
  const titleRef = useRef(null);

  useEffect(() => {
    if (titleRef.current) {
      const letters = titleRef.current.querySelectorAll('.wave-letter');
      letters.forEach((letter, i) => {
        letter.style.animationDelay = `${i * 0.08}s`;
      });
    }
  }, []);

  const titleText = 'Ароматерапия — Путь к гармонии';

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-b from-cream via-mint-pale/20 to-cream pt-20">
      <FloatingParticles />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center">
          <div className="inline-block px-6 py-2 bg-mint-pale/30 rounded-full mb-8 animate-fade-in">
            <span className="text-mint-light text-sm tracking-widest">100% НАТУРАЛЬНЫЕ МАСЛА</span>
          </div>

          <h1 ref={titleRef} className="font-serif text-4xl md:text-6xl lg:text-7xl text-dark leading-tight mb-6">
            {titleText.split('').map((char, i) => (
              char === ' ' 
                ? <span key={i} className="w-4 inline-block"> </span>
                : <span key={i} className="wave-letter">{char}</span>
            ))}
          </h1>

          <p className="text-warm-gray text-lg md:text-xl max-w-2xl mx-auto mb-10 animate-fade-up delay-200">
            Откройте для себя силу природы. Натуральные эфирные масла для здоровья, красоты и гармонии.
          </p>

          <div className="flex flex-wrap gap-4 justify-center animate-fade-up delay-300">
            <a href="#oils" className="bg-mint hover:bg-mint-light text-white px-8 py-3 rounded-full transition flex items-center gap-2">
              Изучить масла <ArrowDown className="w-4 h-4" />
            </a>
            <a href="#about" className="border border-mint text-mint hover:bg-mint hover:text-white px-8 py-3 rounded-full transition">
              Узнать больше
            </a>
          </div>

          <div className="mt-16 flex gap-8 justify-center animate-fade-up delay-400">
            <div><div className="text-2xl font-serif text-mint">20+</div><div className="text-xs text-warm-gray">эфирных масел</div></div>
            <div><div className="text-2xl font-serif text-mint">100%</div><div className="text-xs text-warm-gray">натуральность</div></div>
            <div><div className="text-2xl font-serif text-mint">500+</div><div className="text-xs text-warm-gray">довольных клиентов</div></div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border border-mint/30 rounded-full flex justify-center">
          <div className="w-1 h-2 bg-mint rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;