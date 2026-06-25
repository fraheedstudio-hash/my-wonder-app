const features = [
  { icon: 'ti-lock',            title: 'حماية الملفات',     desc: 'watermark تلقائي على كل ما يُعرض — صور، فيديو، وملفات التصميم.',  accent: false },
  { icon: 'ti-shield-check',    title: 'Escrow آمن',        desc: 'المال محجوز لدى Wonder حتى تأكيد الاستلام من الطرفين.',            accent: true  },
  { icon: 'ti-vector-triangle', title: 'ملفات التصميم',     desc: 'AI · PSD · Figma · PDF — جميع صيغ الجرافيك محمية بالكامل.',       accent: false },
  { icon: 'ti-credit-card',     title: 'دفع دولي',          desc: 'Visa · Mastercard · Apple Pay · تحويل بنكي من أي دولة.',          accent: true  },
  { icon: 'ti-message-2',       title: 'تعليقات مباشرة',   desc: 'العميل يعلق مباشرة على الصور والتصاميم داخل المنصة.',            accent: false },
  { icon: 'ti-file-invoice',    title: 'فاتورة تلقائية',   desc: 'PDF احترافي بعد كل عملية ناجحة — جاهز للمحاسبة.',               accent: true  },
  { icon: 'ti-star',            title: 'نظام التقييم',      desc: 'بعد اكتمال الصفقة، العميل يقيّم المبدع بالنجوم والتعليق.',        accent: false },
  { icon: 'ti-language',        title: 'عربي وإنجليزي',    desc: 'واجهة كاملة باللغتين — للمبدعين والعملاء من كل مكان.',           accent: true  },
]

export default function FeaturesSection() {
  return (
    <section className="py-16 px-5 max-w-5xl mx-auto section-divider">
      <p className="text-xs font-bold uppercase tracking-widest text-center mb-2"
         style={{ color: 'var(--teal-l)', letterSpacing: '0.1em' }}>
        المميزات
      </p>
      <h2 className="text-2xl font-bold text-center mb-10"
          style={{ color: 'var(--txt)' }}>
        للمصورين ومصممي الجرافيك
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((f) => (
          <div
            key={f.title}
            className="wonder-card wonder-card-hover rounded-xl p-5 flex gap-3"
          >
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 text-base"
              style={{
                background: f.accent ? 'var(--orange-bg)' : 'var(--teal-bg)',
                color:      f.accent ? 'var(--orange)'    : 'var(--teal-l)',
              }}
            >
              <i className={`ti ${f.icon}`} aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold mb-1" style={{ color: 'var(--txt)' }}>{f.title}</p>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--mut)' }}>{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
