const reviews = [
  { id: 1, name: 'Анна К.', text: 'Лавандовое масло — мой спаситель от бессонницы. Аромат нежный, успокаивающий. Спасибо AromaEssence!', avatar: 'https://i.pravatar.cc/100?img=1', rating: 5 },
  { id: 2, name: 'Михаил П.', text: 'Мята перечная помогает сосредоточиться на работе. Пользуюсь каждый день, отличное качество!', avatar: 'https://i.pravatar.cc/100?img=3', rating: 5 },
  { id: 3, name: 'Екатерина С.', text: 'Заказала набор масел для релаксации. Всё пришло быстро, упаковано с душой. Буду заказывать ещё!', avatar: 'https://i.pravatar.cc/100?img=5', rating: 5 },
];

const Reviews = () => {
  return (
    <section id="reviews" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 reveal">
          <div className="inline-block px-4 py-1 border border-mint-pale/50 rounded-full mb-4">
            <span className="text-mint-light text-xs tracking-widest">ОТЗЫВЫ</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-dark">Что говорят клиенты</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <div key={review.id} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition reveal" style={{ transitionDelay: `${idx * 0.1}s` }}>
              <div className="flex items-center gap-3 mb-4">
                <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="font-semibold text-dark">{review.name}</h4>
                  <div className="flex gap-1">{'★'.repeat(review.rating)}</div>
                </div>
              </div>
              <p className="text-warm-gray italic">"{review.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;