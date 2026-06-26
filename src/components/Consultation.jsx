import { useState, useEffect } from 'react';
import { useNotification } from '../context/NotificationContext';

const Consultation = () => {
  const { addNotification } = useNotification();
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  // Загрузка сохранённой формы из sessionStorage
  useEffect(() => {
    const savedForm = sessionStorage.getItem('consultationForm');
    if (savedForm) {
      setForm(JSON.parse(savedForm));
    }
  }, []);

  // Автосохранение в sessionStorage при изменении
  const handleChange = (e) => {
    const newForm = { ...form, [e.target.name]: e.target.value };
    setForm(newForm);
    sessionStorage.setItem('consultationForm', JSON.stringify(newForm));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      addNotification('Заполните имя и телефон', 'error');
      return;
    }
    setSent(true);
    addNotification('Заявка отправлена! Мы свяжемся с вами 🌿', 'success');
    setTimeout(() => setSent(false), 3000);
    setForm({ name: '', phone: '', message: '' });
    sessionStorage.removeItem('consultationForm');
  };

  return (
    <section id="consultation" className="py-24 bg-gradient-to-b from-cream to-mint-pale/10">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12 reveal">
          <div className="inline-block px-4 py-1 border border-mint-pale/50 rounded-full mb-4">
            <span className="text-mint-light text-xs tracking-widest">КОНСУЛЬТАЦИЯ</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-dark mb-4">Нужна помощь с выбором?</h2>
          <p className="text-warm-gray">Оставьте заявку, и наш специалист подберёт идеальные масла для вас</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg border border-mint-pale/20 reveal">
          {sent ? (
            <div className="text-center py-12">
              <span className="text-6xl block mb-4">🌿</span>
              <h3 className="text-2xl font-serif text-mint">Спасибо за заявку!</h3>
              <p className="text-warm-gray mt-2">Мы свяжемся с вами в ближайшее время</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-dark mb-1">Имя *</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Введите ваше имя"
                  className="w-full px-4 py-3 border border-mint-pale/50 rounded-xl focus:outline-none focus:border-mint transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-1">Телефон *</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+7 (___) ___-__-__"
                  className="w-full px-4 py-3 border border-mint-pale/50 rounded-xl focus:outline-none focus:border-mint transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-1">Сообщение</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Расскажите, что вас интересует..."
                  rows="3"
                  className="w-full px-4 py-3 border border-mint-pale/50 rounded-xl focus:outline-none focus:border-mint transition resize-none"
                />
              </div>
              <div className="text-xs text-warm-gray/70 text-center">
                💡 Данные автоматически сохраняются при вводе
              </div>
              <button
                type="submit"
                className="w-full bg-mint hover:bg-mint-light text-white py-3 rounded-xl font-semibold transition"
              >
                Отправить заявку
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Consultation;