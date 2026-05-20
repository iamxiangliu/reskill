const testimonials = [
  {
    quote:
      "After losing my accounting position to automation, ReSkill helped me transition into AI ethics consulting. I now earn 40% more than I did before displacement.",
    name: "Maya L.",
    role: "Former Financial Analyst → AI Ethics Consultant",
    year: "Reskilled 2036",
  },
  {
    quote:
      "I graduated with a Computer Science degree in 2029 assuming I was protected. I wasn't. ReSkill showed me that technical skills alone were no longer enough — and gave me a path forward.",
    name: "Jordan T.",
    role: "2029 CS Graduate → Human-AI Collaboration Specialist",
    year: "Reskilled 2031",
  },
  {
    quote:
      "When my entire marketing department was automated in one quarter, I thought my career was over. ReSkill's assessment helped me understand exactly what made me still valuable.",
    name: "Priya S.",
    role: "Former Marketing Manager → Digital Literacy Trainer",
    year: "Reskilled 2034",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-brand-light border-b border-surface-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold text-brand-blue uppercase tracking-widest mb-3">
            Success Stories
          </p>
          <h2 className="text-3xl font-bold text-surface-800">
            Workers Who Found Their Path
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl border border-surface-200 p-7 flex flex-col"
            >
              {/* Quote marks */}
              <span className="text-4xl text-brand-blue font-serif leading-none mb-4 select-none">
                &ldquo;
              </span>

              <p className="text-surface-700 leading-relaxed flex-1 mb-6 text-sm">
                {t.quote}
              </p>

              <div className="border-t border-surface-200 pt-4">
                <p className="font-semibold text-surface-800 text-sm">
                  {t.name}
                </p>
                <p className="text-xs text-surface-600 mt-0.5">{t.role}</p>
                <p className="text-xs text-surface-400 mt-1">{t.year}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
