const testimonials = [
  {
    name: 'أحمد الزهراني', role: 'مصوّر أعراس · الرياض',
    initials: 'أز', stars: 5,
    quote: 'كان عميلي يحمّل الصور ويختفي. مع Wonder لا يحصل على شيء قبل الدفع. غيّر حياتي المهنية.',
  },
  {
    name: 'لينا خليل', role: 'مصممة جرافيك · بيروت',
    initials: 'لخ', stars: 5,
    quote: 'أرفع ملفات الـ AI والـ PSD وأنا مطمئنة. العميل يشوف التصميم ولا يقدر يحمّله قبل الدفع.',
  },
  {
    name: 'Sara Mitchell', role: 'Commercial photographer · Dubai',
    initials: 'SM', stars: 5,
    quote: 'Wonder saved me from 3 payment disputes in one month. My clients trust it more than direct transfer.',
  },
  {
    name: 'Mohammed Al-Amin', role: 'Brand photographer · Kuwait',
    initials: 'MA', stars: 5,
    quote: 'Finally a platform that protects both the photographer and the client. Exactly what the industry needed.',
  },
]

export default function TestimonialsSection() {
  return (
    <section className="py-16 px-5 max-w-5xl mx-auto section-divider">
      <p className="text-xs font-bold uppercase tracking-widest text-center mb-2"
         style={{ color: 'var(--teal-l)', letterSpacing: '0.1em' }}>
        شهادات
      </p>
      <h2 className="text-2xl font-bold text-center mb-10" style={{ color: 'var(--txt)' }}>
        مبدعون وثقوا بـ Wonder
      </h2>

      <div className="grid sm:grid-cols-2 gap-4">
        {testimonials.map((t) => (
          <div key={t.name} className="wonder-card rounded-xl p-5">
            <div className="stars text-sm mb-3">{'★'.repeat(t.stars)}</div>
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--txt)' }}>
              "{t.quote}"
            </p>
            <div className="flex items-center gap-2.5">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                style={{ background: 'var(--teal-bg)', color: 'var(--teal-l)' }}
              >
                {t.initials}
              </div>
              <div>
                <p className="text-xs font-bold" style={{ color: 'var(--txt)' }}>{t.name}</p>
                <p className="text-xs" style={{ color: 'var(--mut)' }}>{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
