import { useState } from 'react';
import { CheckCircle, Droplet, Wind, Clock, Moon, Sparkles } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: 'Выберите масло',
    description: 'Определите цель: для расслабления — лаванда, для бодрости — мята или цитрусы.',
    icon: <Sparkles className="w-6 h-6 text-mint" />,
    tip: 'Начните с одного масла, чтобы понять его влияние на организм.'
  },
  {
    id: 2,
    title: 'Нанесите на диффузор',
    description: 'Добавьте 3-5 капель масла в диффузор. Не переусердствуйте — несколько капель достаточно.',
    icon: <Droplet className="w-6 h-6 text-mint" />,
    tip: 'Для маленьких помещений достаточно 3 капель, для больших — 5-6.'
  },
  {
    id: 3,
    title: 'Включите и наслаждайтесь',
    description: 'Запустите диффузор. Аромат будет распространяться по комнате 2-3 часа.',
    icon: <Wind className="w-6 h-6 text-mint" />,
    tip: 'Не оставляйте диффузор включённым на ночь — делайте перерывы.'
  },
  {
    id: 4,
    title: 'Создайте ритуал',
    description: 'Повторяйте процесс ежедневно в одно и то же время — это поможет закрепить привычку.',
    icon: <Clock className="w-6 h-6 text-mint" />,
    tip: 'Утренний ритуал бодрит, вечерний — расслабляет перед сном.'
  },
  {
    id: 5,
    title: 'Слушайте себя',
    description: 'Прислушивайтесь к своим ощущениям. Ароматерапия — это индивидуальный опыт.',
    icon: <Moon className="w-6 h-6 text-mint" />,
    tip: 'Если аромат кажется слишком сильным, уменьшите количество капель.'
  }
];

const HowToUse = () => {
  const [activeStep, setActiveStep] = useState(1);

  const currentStep = steps.find(s => s.id === activeStep);

  return (
    <section id="how-to-use" className="py-24 bg-gradient-to-b from-cream to-mint-pale/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <div className="inline-block px-4 py-1 border border-mint-pale/50 rounded-full mb-4">
            <span className="text-mint-light text-xs tracking-widest">ГИД ПО АРОМАТЕРАПИИ</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-dark mb-4">Как использовать эфирные масла</h2>
          <p className="text-warm-gray max-w-2xl mx-auto">Погрузитесь в мир ароматов с нашим простым пошаговым руководством</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          {/* Левая колонка — навигация */}
          <div className="reveal-left">
            <div className="space-y-4">
              {steps.map((step) => (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className={`w-full text-left p-4 rounded-xl transition-all duration-300 flex items-center gap-4 ${
                    activeStep === step.id 
                      ? 'bg-mint text-white shadow-lg' 
                      : 'bg-white hover:bg-mint-pale/30 text-dark'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    activeStep === step.id 
                      ? 'bg-white/20 text-white' 
                      : 'bg-mint-pale/30 text-mint'
                  }`}>
                    {step.id}
                  </div>
                  <span className={`font-medium ${activeStep === step.id ? 'text-white' : 'text-dark'}`}>
                    {step.title}
                  </span>
                  {activeStep === step.id && <CheckCircle className="w-5 h-5 ml-auto" />}
                </button>
              ))}
            </div>
          </div>

          {/* Правая колонка — описание шага */}
          <div className="reveal-right bg-white p-8 rounded-2xl shadow-lg border border-mint-pale/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-mint-pale/20 rounded-full">
                {currentStep.icon}
              </div>
              <span className="text-sm text-mint-light font-medium">Шаг {currentStep.id}</span>
            </div>
            <h3 className="font-serif text-2xl text-dark mb-3">{currentStep.title}</h3>
            <p className="text-warm-gray text-lg leading-relaxed mb-4">{currentStep.description}</p>
            <div className="bg-mint-pale/20 p-4 rounded-xl">
              <p className="text-sm text-mint-light flex items-start gap-2">
                <span className="text-xl">💡</span>
                <span><span className="font-medium">Совет:</span> {currentStep.tip}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Индикаторы */}
        <div className="flex justify-center gap-2 mt-8">
          {steps.map((step) => (
            <button
              key={step.id}
              onClick={() => setActiveStep(step.id)}
              className={`h-1 rounded-full transition-all duration-300 ${
                activeStep === step.id ? 'w-8 bg-mint' : 'w-4 bg-mint-pale/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowToUse;