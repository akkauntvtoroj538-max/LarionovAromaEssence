const About = () => {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-cream to-mint-pale/20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="reveal">
          <div className="inline-block px-4 py-1 border border-mint-pale/50 rounded-full mb-6">
            <span className="text-mint-light text-xs tracking-widest">О НАС</span>
          </div>
          <h2 className="font-serif text-5xl md:text-6xl text-mint mb-8 leading-tight">
            Мы создаём
            <br />
            <span className="text-gold">ароматы для души</span>
          </h2>
          <div className="about-text max-w-3xl mx-auto text-center">
            <p className="mb-6">
              AromaEssence — это не просто магазин эфирных масел. 
              Это место, где природа встречается с искусством, 
              а каждый аромат становится частью вашей истории.
            </p>
            <p>
              Мы вручную отбираем лучшие масла со всего мира, 
              чтобы вы могли подарить себе мгновения чистого 
              счастья и гармонии.
            </p>
          </div>
          <div className="mt-12 flex flex-wrap gap-8 justify-center">
            <div><span className="text-3xl font-serif text-mint">🌿</span><p className="text-sm text-warm-gray">Натуральные ингредиенты</p></div>
            <div><span className="text-3xl font-serif text-mint">🧪</span><p className="text-sm text-warm-gray">Лабораторно проверено</p></div>
            <div><span className="text-3xl font-serif text-mint">💚</span><p className="text-sm text-warm-gray">Эко-упаковка</p></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;