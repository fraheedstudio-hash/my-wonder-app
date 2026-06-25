import Navbar from '@/components/layout/Navbar'
import SubscriptionPopup from '@/components/ui/SubscriptionPopup'
import Link from 'next/link'

const STATS = [
  { icon: 'ti-folder',       label: 'مشاريع نشطة', value: '2',       sub: 'من أصل 3 (مجاني)' },
  { icon: 'ti-credit-card',  label: 'دفعات مستلمة', value: 'SAR 5,200', sub: 'هذا الشهر'       },
  { icon: 'ti-star',         label: 'تقييمك',       value: '4.8 ★',   sub: 'من ١٤ تقييم'       },
  { icon: 'ti-users',        label: 'عملاؤك',       value: '14',      sub: 'عبر Wonder'         },
]

const RECENT_PROJECTS = [
  { id: 'p1', title: 'حفل زفاف Al-Rashidi', client: 'نورة الراشدي', status: 'awaiting_payment', amount: 3500, currency: 'SAR', files: 127 },
  { id: 'p2', title: 'جلسة تصوير منتجات',  client: 'متجر Bloom',    status: 'completed',        amount: 1200, currency: 'SAR', files: 34  },
  { id: 'p3', title: 'تصوير عائلي — الربيع', client: 'عائلة القرشي', status: 'revision_requested',amount: 800, currency: 'SAR', files: 52  },
]

const STATUS_STYLE: Record<string, { label: string; color: string; bg: string }> = {
  awaiting_payment:    { label: 'بانتظار الدفع',  color: 'var(--orange)', bg: 'var(--orange-bg)' },
  completed:           { label: 'مكتمل',            color: 'var(--green)',  bg: 'var(--green-bg)'  },
  revision_requested:  { label: 'طُلب تعديل',      color: 'var(--red)',    bg: 'rgba(216,90,48,0.1)' },
}

export default function DashboardPage() {
  return (
    <>
      <Navbar />

      <main className="max-w-6xl mx-auto px-5 py-10">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: 'var(--txt)' }}>
              مرحباً، أحمد 👋
            </h1>
            <p className="text-sm mt-1" style={{ color: 'var(--mut)' }}>
              هذه لوحة تحكم المصوّر — تابع مشاريعك ودفعاتك
            </p>
          </div>
          <Link href="/projects/new" className="btn-primary text-sm">
            <i className="ti ti-plus" aria-hidden="true" />
            مشروع جديد
          </Link>
        </div>

        {/* Plan Banner */}
        <div
          className="rounded-xl p-4 mb-8 flex items-center justify-between gap-4 border"
          style={{ background: 'var(--orange-bg)', borderColor: 'rgba(232,148,58,0.3)' }}
        >
          <div className="flex items-center gap-3">
            <i className="ti ti-info-circle text-xl" style={{ color: 'var(--orange)' }} aria-hidden="true" />
            <div>
              <p className="text-sm font-bold" style={{ color: 'var(--orange)' }}>
                أنت على الباقة المجانية — ٢ من ٣ مشاريع مستخدمة
              </p>
              <p className="text-xs" style={{ color: 'var(--mut)' }}>
                ترقّ للباقة الاحترافية للحصول على مشاريع غير محدودة وEscrow آمن
              </p>
            </div>
          </div>
          <Link href="/pricing" className="btn-primary text-xs flex-shrink-0" style={{ padding: '8px 16px' }}>
            ترقية الباقة
          </Link>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {STATS.map((s) => (
            <div key={s.label} className="wonder-card rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <i className={`ti ${s.icon} text-base`} style={{ color: 'var(--teal-l)' }} aria-hidden="true" />
                <span className="text-xs" style={{ color: 'var(--mut)' }}>{s.label}</span>
              </div>
              <p className="text-2xl font-bold" style={{ color: 'var(--txt)' }}>{s.value}</p>
              <p className="text-xs mt-1" style={{ color: 'var(--dim)' }}>{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Recent Projects */}
        <div className="wonder-card rounded-xl overflow-hidden">
          <div
            className="flex items-center justify-between px-5 py-4 border-b"
            style={{ borderColor: 'var(--bord)' }}
          >
            <h2 className="text-sm font-bold" style={{ color: 'var(--txt)' }}>المشاريع الأخيرة</h2>
            <Link href="/projects" className="text-xs" style={{ color: 'var(--teal-l)' }}>
              عرض الكل
            </Link>
          </div>
          <div className="divide-y" style={{ borderColor: 'var(--bord)' }}>
            {RECENT_PROJECTS.map((p) => {
              const st = STATUS_STYLE[p.status]
              return (
                <div
                  key={p.id}
                  className="flex items-center gap-4 px-5 py-4 hover:bg-[var(--card2)] transition-colors"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: 'var(--surf)' }}
                  >
                    <i className="ti ti-camera text-base" style={{ color: 'var(--teal-l)' }} aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold truncate" style={{ color: 'var(--txt)' }}>{p.title}</p>
                    <p className="text-xs" style={{ color: 'var(--mut)' }}>
                      {p.client} · {p.files} ملف
                    </p>
                  </div>
                  <span
                    className="text-xs px-2.5 py-1 rounded-full border-none flex-shrink-0"
                    style={{ background: st.bg, color: st.color }}
                  >
                    {st.label}
                  </span>
                  <p className="text-sm font-bold flex-shrink-0" style={{ color: 'var(--txt)' }}>
                    {p.currency} {p.amount.toLocaleString()}
                  </p>
                  <Link
                    href={`/projects/${p.id}`}
                    className="text-xs flex-shrink-0"
                    style={{ color: 'var(--teal-l)' }}
                  >
                    عرض
                    <i className="ti ti-arrow-left text-xs mr-1" aria-hidden="true" />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </main>

      {/* Subscription popup appears 2s after login */}
      <SubscriptionPopup delay={2000} />
    </>
  )
}
