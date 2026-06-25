const steps = [
  {
    num: '01',
    icon: 'ti-cloud-upload',
    title: 'سلّم بثقة',
    desc: 'ارفع صورك أو ملفات التصميم — تُحفظ بجودة كاملة على سيرفرات Wonder المحمية.',
    accent: false,
  },
  {
    num: '02',
    icon: 'ti-eye',
    title: 'العميل يطّلع فقط',
    desc: 'يرى المعاينة كاملة ويعلّق ويطلب تعديلات — لكن بدون أي صلاحية للتحميل.',
    accent: false,
  },
  {
    num: '03',
    icon: 'ti-lock-open',
    title: 'استلم حقك أولاً',
    desc: 'الدفع يفتح الملفات تلقائياً في نفس اللحظة. المال يُحوّل لك فوراً.',
    accent: true,
  },
]

export default function HowItWorksSection() {
  return (
    <section className="py-16 px-5 max-w-5xl mx-auto section-divider">
      <p className="text-xs font-bold uppercase tracking-widest text-center mb-2"
         style={{ color: 'var(--teal-l)', letterSpacing: '0.1em' }}>
        كيف تعمل النافذة
      </p>
      <h2 className="text-2xl font-bold text-center mb-10"
          style={{ color: 'var(--txt)' }}>
        عملية واحدة — لا مخاطر على أحد
      </h2>

      <div className="grid md:grid-cols-3 gap-5">
        {steps.map((step) => (
          <div
            key={step.num}
            className="wonder-card rounded-xl p-6"
            style={{
              borderColor: step.accent ? 'var(--orange)' : 'var(--bord)',
              background:  step.accent ? 'rgba(232,148,58,0.04)' : 'var(--card)',
            }}
          >
            <span
              className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-4"
              style={{
                background: step.accent ? 'var(--orange-bg)'  : 'var(--teal-bg)',
                color:      step.accent ? 'var(--orange)'     : 'var(--teal-l)',
              }}
            >
              {step.num}
            </span>
            <div
              className="text-3xl mb-3"
              style={{ color: step.accent ? 'var(--orange)' : 'var(--teal-l)' }}
            >
              <i className={`ti ${step.icon}`} aria-hidden="true" />
            </div>
            <h3 className="text-sm font-bold mb-2" style={{ color: 'var(--txt)' }}>
              {step.title}
            </h3>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--mut)' }}>
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
