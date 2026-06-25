'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function HeroSection() {
  const [paid, setPaid] = useState(false)

  const togglePay = () => setPaid((p) => !p)

  return (
    <section className="py-14 px-5 text-center max-w-4xl mx-auto">

      {/* Badge */}
      <div className="wonder-badge wonder-badge-orange inline-flex mb-6">
        <i className="ti ti-shield-lock text-sm" aria-hidden="true" />
        نافذة استلام وتسليم آمنة للمبدعين
      </div>

      {/* Headline */}
      <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4 mx-auto max-w-xl">
        <span style={{ color: 'var(--txt)' }}>
          سلّم أعمالك{' '}
          <span style={{ color: 'var(--teal-l)' }}>بثقة.</span>
        </span>
        <br />
        <span style={{ color: 'var(--orange)' }}>استلم حقك أولاً.</span>
      </h1>

      <p className="text-base mb-10 mx-auto max-w-md" style={{ color: 'var(--mut)', lineHeight: '1.8' }}>
        Wonder هي النافذة الوحيدة بين المصوّر والعميل — العميل يطّلع على كل شيء،
        لكن لا يحمّل شيئاً حتى يتم الدفع.
      </p>

      {/* ── Interactive Concept Window ── */}
      <div
        className="mx-auto mb-10 rounded-wonder overflow-hidden border"
        style={{ maxWidth: 560, background: 'var(--surf)', borderColor: 'var(--bord2)' }}
      >
        {/* Browser Chrome */}
        <div
          className="flex items-center gap-2 px-4 py-3 border-b"
          style={{ background: 'var(--card2)', borderColor: 'var(--bord)' }}
        >
          <div className="flex gap-1.5">
            {['#FF5F57','#FEBC2E','#28C840'].map((c) => (
              <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
            ))}
          </div>
          <div
            className="flex-1 rounded text-xs px-3 py-1 text-right"
            style={{ background: 'var(--dim)', color: 'var(--mut)' }}
          >
            wonder.app / project / wedding-alrashidi-2025
          </div>
        </div>

        {/* Two-panel layout */}
        <div className="grid grid-cols-2" style={{ minHeight: 280 }}>

          {/* LEFT — Photographer */}
          <div
            className="p-4 flex flex-col gap-3"
            style={{ borderRight: '0.5px solid var(--bord)' }}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="wonder-badge wonder-badge-teal text-xs">
                <i className="ti ti-camera text-xs" aria-hidden="true" />
                المصوّر
              </span>
            </div>
            <p className="text-sm font-bold" style={{ color: 'var(--txt)' }}>رفع ١٢٧ ملف</p>
            <p className="text-xs" style={{ color: 'var(--mut)' }}>جودة كاملة — محمية على Wonder</p>

            {/* File list */}
            <div className="flex flex-col gap-1.5 flex-1">
              {[
                { icon: 'ti-photo', name: 'DSC_0847_final.jpg', size: '24 MB' },
                { icon: 'ti-video', name: 'highlight_reel.mp4', size: '1.2 GB' },
                { icon: 'ti-photo', name: 'DSC_1024_edit.jpg',  size: '18 MB' },
              ].map((f) => (
                <div
                  key={f.name}
                  className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 border"
                  style={{ background: 'var(--card)', borderColor: 'var(--bord)' }}
                >
                  <i className={`ti ${f.icon} text-sm`} style={{ color: 'var(--teal-l)' }} aria-hidden="true" />
                  <span className="text-xs flex-1 truncate" style={{ color: 'var(--txt)' }}>{f.name}</span>
                  <span className="text-xs" style={{ color: 'var(--mut)' }}>{f.size}</span>
                  <i
                    className={`ti text-xs ${paid ? 'ti-lock-open' : 'ti-lock'}`}
                    style={{ color: paid ? 'var(--green)' : 'var(--dim)' }}
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>

            {/* Watermark grid */}
            <div
              className="rounded-lg p-2 border"
              style={{ background: 'var(--card)', borderColor: 'var(--bord)' }}
            >
              <div className="grid grid-cols-3 gap-1">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="rounded flex items-center justify-center relative overflow-hidden"
                    style={{ background: 'var(--dim)', height: 38 }}
                  >
                    <i className="ti ti-photo text-sm" style={{ color: 'var(--mut)' }} aria-hidden="true" />
                    <div className="watermark-overlay" style={{ fontSize: 8 }}>WONDER</div>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-xs text-center" style={{ color: 'var(--mut)' }}>
              العميل يرى المعاينة — بدون تحميل
            </p>
          </div>

          {/* RIGHT — Client */}
          <div className="p-4 flex flex-col gap-3">
            <div className="mb-1">
              <span className="wonder-badge wonder-badge-green text-xs">
                <i className="ti ti-user text-xs" aria-hidden="true" />
                العميل
              </span>
            </div>
            <p className="text-sm font-bold" style={{ color: 'var(--txt)' }}>
              {paid ? 'الملفات جاهزة للتحميل' : 'ادفع لاستلام الملفات'}
            </p>
            <p className="text-xs" style={{ color: 'var(--mut)' }}>
              {paid ? '١٢٧ ملف — مفتوحة بعد الدفع' : '١٢٧ ملف بانتظار الدفع'}
            </p>

            {!paid ? (
              /* Payment UI */
              <div
                className="rounded-lg p-3 border flex flex-col gap-2"
                style={{ background: 'var(--card)', borderColor: 'var(--bord)' }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: 'var(--mut)' }}>إجمالي المشروع</span>
                  <span className="text-base font-bold" style={{ color: 'var(--txt)' }}>٣٬٥٠٠ ر.س</span>
                </div>
                <div className="flex gap-1.5">
                  {['Visa', 'Apple Pay', 'تحويل'].map((m, i) => (
                    <span
                      key={m}
                      className="text-xs px-2 py-0.5 rounded border"
                      style={{
                        borderColor: i === 0 ? 'var(--orange)' : 'var(--bord2)',
                        color:       i === 0 ? 'var(--orange)' : 'var(--mut)',
                        background:  i === 0 ? 'var(--orange-bg)' : 'transparent',
                      }}
                    >
                      {m}
                    </span>
                  ))}
                </div>
                <button
                  onClick={togglePay}
                  className="w-full text-xs font-bold py-2 rounded-lg flex items-center justify-center gap-1.5"
                  style={{ background: 'var(--orange)', color: '#fff', border: 'none', cursor: 'pointer' }}
                >
                  <i className="ti ti-lock-open text-sm" aria-hidden="true" />
                  ادفع واستلم ملفاتك
                </button>
                <p className="text-xs text-center" style={{ color: 'var(--mut)' }}>
                  المبلغ محجوز لدى Wonder حتى التسليم
                </p>
              </div>
            ) : (
              /* Unlocked UI */
              <div
                className="rounded-lg p-3 border text-center"
                style={{ background: 'var(--green-bg)', borderColor: 'rgba(29,158,117,0.25)' }}
              >
                <div className="text-2xl mb-2" style={{ color: 'var(--green)' }}>
                  <i className="ti ti-circle-check" aria-hidden="true" />
                </div>
                <p className="text-xs font-bold mb-0.5" style={{ color: 'var(--green)' }}>
                  تم الدفع — الملفات مفتوحة
                </p>
                <p className="text-xs mb-3" style={{ color: 'rgba(29,158,117,0.7)' }}>
                  تم تحويل المبلغ للمصوّر
                </p>
                <div className="flex flex-col gap-1">
                  {['DSC_0847_final.jpg', 'highlight_reel.mp4', 'تحميل الكل (١٢٧ ملف)'].map((f) => (
                    <button
                      key={f}
                      className="text-xs py-1.5 px-2 rounded flex items-center gap-1.5"
                      style={{
                        background: 'rgba(29,158,117,0.15)',
                        border: '0.5px solid rgba(29,158,117,0.25)',
                        color: 'var(--green)',
                        cursor: 'pointer',
                      }}
                    >
                      <i className="ti ti-download text-xs" aria-hidden="true" />
                      {f}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Step bar */}
        <div
          className="flex items-center justify-center gap-2 px-4 py-2.5 border-t border-b text-xs"
          style={{ background: 'var(--card2)', borderColor: 'var(--bord)' }}
        >
          {[
            { icon: 'ti-cloud-upload', text: 'يسلّم', accent: false },
            null,
            { icon: 'ti-eye', text: 'يطّلع', accent: false },
            null,
            { icon: 'ti-credit-card', text: 'يدفع أولاً', accent: true },
            null,
            { icon: 'ti-lock-open', text: 'يستلم', accent: true },
          ].map((item, i) =>
            item === null ? (
              <i key={i} className="ti ti-arrow-left text-base" style={{ color: 'var(--dim)' }} aria-hidden="true" />
            ) : (
              <div key={i} className="flex items-center gap-1" style={{ color: item.accent ? 'var(--orange)' : 'var(--mut)' }}>
                <i className={`ti ${item.icon} text-sm`} aria-hidden="true" />
                <span>{item.text}</span>
              </div>
            )
          )}
        </div>

        {/* Toggle */}
        <div
          className="flex items-center justify-center gap-3 px-4 py-3"
          style={{ background: 'var(--card2)' }}
        >
          <span className="text-xs" style={{ color: 'var(--mut)' }}>جرّب:</span>
          <button
            onClick={togglePay}
            className="relative"
            style={{
              width: 36, height: 20,
              background: paid ? 'var(--teal)' : 'var(--dim)',
              borderRadius: 10,
              border: 'none',
              cursor: 'pointer',
              transition: 'background 0.2s',
              flexShrink: 0,
            }}
            aria-label="تبديل حالة الدفع"
          >
            <span
              style={{
                position: 'absolute',
                top: 3,
                right: paid ? 3 : 17,
                width: 14, height: 14,
                background: '#fff',
                borderRadius: '50%',
                transition: 'right 0.2s',
              }}
            />
          </button>
          <span
            className="text-xs font-bold"
            style={{ color: paid ? 'var(--green)' : 'var(--red)', minWidth: 160 }}
          >
            {paid ? 'بعد الدفع — الملفات مفتوحة' : 'قبل الدفع — الملفات مقفلة'}
          </span>
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="flex flex-wrap gap-3 justify-center mb-10">
        <Link href="/signup" className="btn-primary text-sm">
          ابدأ مجاناً — لا بطاقة مطلوبة
        </Link>
        <Link href="/photographers" className="btn-outline text-sm">
          أنا عميل — أبحث عن مصوّر
        </Link>
      </div>

      {/* Social Proof Strip */}
      <div
        className="flex flex-wrap items-center justify-center gap-6 text-sm border-t pt-8"
        style={{ borderColor: 'var(--bord)', color: 'var(--mut)' }}
      >
        {[
          { icon: 'ti-shield-check', text: 'صفر خسائر بعد Wonder', accent: false },
          { icon: 'ti-users',        text: '+٥٬٠٠٠ مبدع مسجّل',  accent: false },
          { icon: 'ti-star',         text: '٩٨٪ نسبة التحصيل',    accent: true  },
          { icon: 'ti-world',        text: '١٢ دولة عربية',       accent: false },
        ].map(({ icon, text, accent }) => (
          <div key={text} className="flex items-center gap-1.5">
            <i
              className={`ti ${icon} text-sm`}
              style={{ color: accent ? 'var(--orange)' : 'var(--teal-l)' }}
              aria-hidden="true"
            />
            {text}
          </div>
        ))}
      </div>
    </section>
  )
}
