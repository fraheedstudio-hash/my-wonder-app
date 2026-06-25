import Link from 'next/link'
import { PLANS, type SubscriptionPlan } from '@/types'

const PLAN_ORDER: SubscriptionPlan[] = ['free', 'pro', 'agency']

const PLAN_FEATURES_DISPLAY = [
  { key: 'projectsPerMonth', label: 'المشاريع / شهر' },
  { key: 'storageGB',        label: 'التخزين' },
  { key: 'escrow',           label: 'Escrow آمن' },
  { key: 'internationalPayments', label: 'دفع دولي' },
  { key: 'featuredListing',  label: 'ظهور مميز' },
  { key: 'autoInvoice',      label: 'فاتورة تلقائية' },
  { key: 'analytics',        label: 'تقارير وتحليلات' },
  { key: 'prioritySupport',  label: 'أولوية الدعم' },
]

export default function PricingSection() {
  return (
    <section className="py-16 px-5 max-w-5xl mx-auto section-divider">
      <p className="text-xs font-bold uppercase tracking-widest text-center mb-2"
         style={{ color: 'var(--teal-l)', letterSpacing: '0.1em' }}>
        الأسعار
      </p>
      <h2 className="text-2xl font-bold text-center mb-2" style={{ color: 'var(--txt)' }}>
        ابدأ مجاناً — وسِّع حين تنمو
      </h2>
      <p className="text-sm text-center mb-10" style={{ color: 'var(--mut)' }}>
        لا بطاقة ائتمان مطلوبة للبدء
      </p>

      <div className="grid md:grid-cols-3 gap-4">
        {PLAN_ORDER.map((planKey) => {
          const plan = PLANS[planKey]
          const isFeatured = planKey === 'pro'

          return (
            <div
              key={planKey}
              className="wonder-card rounded-xl p-6 flex flex-col"
              style={{
                borderColor: isFeatured ? 'var(--teal)' : 'var(--bord)',
                background:  isFeatured ? 'rgba(43,168,200,0.06)' : 'var(--card)',
              }}
            >
              {isFeatured && (
                <span
                  className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-4 text-center"
                  style={{ background: 'rgba(43,168,200,0.15)', color: 'var(--teal-l)' }}
                >
                  الأكثر شيوعاً
                </span>
              )}

              <p className="text-sm mb-1" style={{ color: 'var(--mut)' }}>{plan.nameAr}</p>
              <p className="text-4xl font-bold leading-none mb-1" style={{ color: 'var(--txt)' }}>
                ${plan.price}
              </p>
              <p className="text-xs mb-6" style={{ color: 'var(--mut)' }}>
                {plan.price === 0 ? 'للأبد' : '/شهر'}
              </p>

              <ul className="space-y-2 mb-6 flex-1">
                {PLAN_FEATURES_DISPLAY.map(({ key, label }) => {
                  const val = plan[key as keyof typeof plan]
                  const isAvail = typeof val === 'boolean' ? val : true
                  const isOrange = key === 'featuredListing' && val

                  return (
                    <li
                      key={key}
                      className="flex items-center gap-2 text-xs"
                      style={{ color: isAvail ? 'var(--mut)' : 'var(--dim)' }}
                    >
                      <i
                        className={`ti ${isAvail ? 'ti-check' : 'ti-x'} text-xs`}
                        style={{ color: isOrange ? 'var(--orange)' : isAvail ? 'var(--teal-l)' : 'var(--dim)' }}
                        aria-hidden="true"
                      />
                      {label}
                      {typeof val !== 'boolean' && (
                        <span className="mr-auto font-bold" style={{ color: 'var(--txt)' }}>
                          {key === 'storageGB'
                            ? (val as number >= 1 ? `${val} GB` : `${(val as number * 1024).toFixed(0)} MB`)
                            : val === 'unlimited' ? 'غير محدود' : val}
                        </span>
                      )}
                    </li>
                  )
                })}
              </ul>

              <Link
                href={planKey === 'free' ? '/signup' : planKey === 'agency' ? '/contact' : '/signup?plan=pro'}
                className={isFeatured ? 'btn-secondary text-center text-sm w-full block' : 'btn-outline text-center text-sm w-full block'}
                style={{ padding: '10px' }}
              >
                {planKey === 'free' ? 'ابدأ مجاناً' : planKey === 'agency' ? 'تواصل معنا' : 'اشترك الآن'}
              </Link>
            </div>
          )
        })}
      </div>
    </section>
  )
}
