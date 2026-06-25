'use client'

import { useState, useEffect } from 'react'

interface SubscriptionPopupProps {
  delay?: number  // ms before showing
}

export default function SubscriptionPopup({ delay = 2000 }: SubscriptionPopupProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay)
    return () => clearTimeout(timer)
  }, [delay])

  if (!visible) return null

  return (
    <div
      className="popup-overlay animate-fade-in"
      onClick={(e) => { if (e.target === e.currentTarget) setVisible(false) }}
      role="dialog"
      aria-modal="true"
      aria-label="اشتراك Wonder"
    >
      <div
        className="animate-slide-up rounded-wonder p-7 relative w-full max-w-sm text-center"
        style={{ background: 'var(--card)', border: '1px solid var(--bord3)' }}
      >
        {/* Close */}
        <button
          onClick={() => setVisible(false)}
          className="absolute top-3 left-4 text-lg"
          style={{ background: 'none', border: 'none', color: 'var(--mut)', cursor: 'pointer' }}
          aria-label="إغلاق"
        >
          ✕
        </button>

        {/* Icon */}
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl"
          style={{ background: 'var(--orange-bg)', color: 'var(--orange)' }}
        >
          <i className="ti ti-crown" aria-hidden="true" />
        </div>

        <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--txt)' }}>
          ارفع مستواك مع Wonder
        </h3>
        <p className="text-sm mb-5" style={{ color: 'var(--mut)', lineHeight: 1.7 }}>
          أنت الآن على الباقة المجانية. اشترك في الباقة الاحترافية للحصول على حماية وأرباح أكثر.
        </p>

        {/* Perks */}
        <div
          className="rounded-xl p-4 mb-5 text-right"
          style={{ background: 'var(--surf)' }}
        >
          {[
            { icon: 'ti-infinity',       text: 'مشاريع غير محدودة' },
            { icon: 'ti-shield-check',   text: 'Escrow + دفع دولي آمن' },
            { icon: 'ti-star',           text: 'ظهور مميز أمام العملاء (باقة الوكالة)' },
            { icon: 'ti-file-invoice',   text: 'فاتورة PDF تلقائية' },
          ].map(({ icon, text }) => (
            <div key={text} className="flex items-center gap-2 text-sm mb-2 last:mb-0"
                 style={{ color: 'var(--mut)' }}>
              <i className={`ti ${icon} text-sm flex-shrink-0`}
                 style={{ color: 'var(--orange)' }} aria-hidden="true" />
              {text}
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-2">
          <button
            onClick={() => setVisible(false)}
            className="btn-primary w-full justify-center text-sm"
            style={{ padding: '11px' }}
          >
            اشترك بـ $19/شهر
          </button>
          <button
            onClick={() => setVisible(false)}
            className="text-xs"
            style={{ background: 'none', border: 'none', color: 'var(--mut)', cursor: 'pointer', padding: 6 }}
          >
            لاحقاً — ابقَ على المجاني
          </button>
        </div>
      </div>
    </div>
  )
}
