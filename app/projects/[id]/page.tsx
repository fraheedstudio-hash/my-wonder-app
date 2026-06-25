'use client'

import { useState } from 'react'
import Navbar from '@/components/layout/Navbar'
import { formatFileSize } from '@/types'

// Demo data
const PROJECT = {
  id: 'p1',
  title: 'حفل زفاف Al-Rashidi',
  photographer: 'أحمد الزهراني',
  client: 'نورة الراشدي',
  amount: 3500,
  currency: 'SAR',
  status: 'awaiting_payment' as const,
  files: [
    { id: 'f1', name: 'DSC_0847_final.jpg', size: 24 * 1024 * 1024, type: 'image/jpeg' },
    { id: 'f2', name: 'DSC_0901_final.jpg', size: 22 * 1024 * 1024, type: 'image/jpeg' },
    { id: 'f3', name: 'DSC_1024_edit.jpg',  size: 18 * 1024 * 1024, type: 'image/jpeg' },
    { id: 'f4', name: 'highlight_reel.mp4', size: 1.2 * 1024 * 1024 * 1024, type: 'video/mp4' },
    { id: 'f5', name: 'DSC_1156_edit.jpg',  size: 21 * 1024 * 1024, type: 'image/jpeg' },
    { id: 'f6', name: 'DSC_1220_final.jpg', size: 19 * 1024 * 1024, type: 'image/jpeg' },
  ],
}

export default function ProjectPage({ params }: { params: { id: string } }) {
  const [paid, setPaid] = useState(false)
  const [comment, setComment] = useState('')
  const [comments, setComments] = useState([
    { id: 'c1', author: 'نورة الراشدي', text: 'الصور رائعة! أريد تعديل بسيط على الإضاءة في الصورة الثالثة.', time: 'منذ ساعة' },
    { id: 'c2', author: 'أحمد الزهراني', text: 'تم التعديل المطلوب، راجعي الصورة رقم ٣ مجدداً.', time: 'منذ ٣٠ دقيقة' },
  ])
  const [rating, setRating] = useState(0)
  const [reviewText, setReviewText] = useState('')
  const [reviewSubmitted, setReviewSubmitted] = useState(false)

  const submitComment = () => {
    if (!comment.trim()) return
    setComments([...comments, { id: `c${Date.now()}`, author: 'أنتِ', text: comment, time: 'الآن' }])
    setComment('')
  }

  const submitReview = () => {
    if (!rating) return
    setReviewSubmitted(true)
  }

  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto px-5 py-8">

        {/* Header */}
        <div className="flex items-start justify-between mb-6 gap-4">
          <div>
            <h1 className="text-xl font-bold" style={{ color: 'var(--txt)' }}>{PROJECT.title}</h1>
            <p className="text-sm mt-1" style={{ color: 'var(--mut)' }}>
              المصوّر: {PROJECT.photographer} · العميل: {PROJECT.client}
            </p>
          </div>
          <span
            className="text-xs px-3 py-1.5 rounded-full flex-shrink-0"
            style={{
              background: paid ? 'var(--green-bg)' : 'var(--orange-bg)',
              color:      paid ? 'var(--green)'    : 'var(--orange)',
            }}
          >
            <i className={`ti ${paid ? 'ti-circle-check' : 'ti-lock'} text-xs ml-1`} aria-hidden="true" />
            {paid ? 'تم الدفع — مكتمل' : 'بانتظار الدفع'}
          </span>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">

          {/* Files Grid — 2/3 */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-bold mb-3" style={{ color: 'var(--txt)' }}>
              الملفات ({PROJECT.files.length})
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {PROJECT.files.map((f) => {
                const isImg = f.type.startsWith('image')
                return (
                  <div
                    key={f.id}
                    className="wonder-card rounded-xl overflow-hidden"
                    style={{ aspectRatio: '4/3', position: 'relative' }}
                  >
                    {/* Preview area */}
                    <div
                      className="absolute inset-0 flex items-center justify-center"
                      style={{ background: 'var(--dim)' }}
                    >
                      <i
                        className={`ti ${isImg ? 'ti-photo' : 'ti-video'} text-3xl`}
                        style={{ color: 'var(--mut)' }}
                        aria-hidden="true"
                      />
                      {/* Watermark */}
                      {!paid && (
                        <div className="watermark-overlay" style={{ fontSize: 10 }}>
                          WONDER
                        </div>
                      )}
                    </div>

                    {/* File info */}
                    <div
                      className="absolute bottom-0 left-0 right-0 px-2 py-1.5"
                      style={{ background: 'rgba(14,18,21,0.85)' }}
                    >
                      <p className="text-xs truncate" style={{ color: 'var(--txt)' }}>{f.name}</p>
                      <p className="text-xs" style={{ color: 'var(--mut)' }}>{formatFileSize(f.size)}</p>
                    </div>

                    {/* Lock / Download overlay */}
                    {paid ? (
                      <button
                        className="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center"
                        style={{ background: 'var(--green)', color: '#fff', border: 'none', cursor: 'pointer' }}
                        aria-label="تحميل"
                      >
                        <i className="ti ti-download text-xs" aria-hidden="true" />
                      </button>
                    ) : (
                      <div
                        className="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center"
                        style={{ background: 'rgba(0,0,0,0.6)' }}
                      >
                        <i className="ti ti-lock text-xs" style={{ color: 'var(--mut)' }} aria-hidden="true" />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Download All — only when paid */}
            {paid && (
              <button
                className="btn-secondary w-full mt-4 justify-center text-sm"
                style={{ padding: 11 }}
              >
                <i className="ti ti-download" aria-hidden="true" />
                تحميل جميع الملفات ({PROJECT.files.length})
              </button>
            )}

            {/* Comments */}
            <div className="mt-6">
              <h2 className="text-sm font-bold mb-3" style={{ color: 'var(--txt)' }}>التعليقات</h2>
              <div className="space-y-3 mb-3">
                {comments.map((c) => (
                  <div key={c.id} className="wonder-card rounded-xl p-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <p className="text-xs font-bold" style={{ color: 'var(--txt)' }}>{c.author}</p>
                      <p className="text-xs" style={{ color: 'var(--dim)' }}>{c.time}</p>
                    </div>
                    <p className="text-sm" style={{ color: 'var(--mut)' }}>{c.text}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && submitComment()}
                  className="wonder-input flex-1"
                  placeholder="اكتبي تعليقاً..."
                />
                <button onClick={submitComment} className="btn-teal text-sm flex-shrink-0">
                  إرسال
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar — 1/3 */}
          <div className="space-y-4">

            {/* Payment box */}
            {!paid ? (
              <div
                className="wonder-card rounded-xl p-5"
                style={{ borderColor: 'var(--orange)' }}
              >
                <h2 className="text-sm font-bold mb-4" style={{ color: 'var(--txt)' }}>
                  ادفع لاستلام الملفات
                </h2>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs" style={{ color: 'var(--mut)' }}>إجمالي المشروع</span>
                  <span className="text-xl font-bold" style={{ color: 'var(--txt)' }}>
                    {PROJECT.currency} {PROJECT.amount.toLocaleString()}
                  </span>
                </div>
                <div className="flex gap-2 mb-4">
                  {['Visa', 'Apple Pay', 'تحويل'].map((m, i) => (
                    <button
                      key={m}
                      className="flex-1 text-xs py-1.5 rounded-lg border transition-all"
                      style={{
                        borderColor: i === 0 ? 'var(--orange)' : 'var(--bord2)',
                        color:       i === 0 ? 'var(--orange)' : 'var(--mut)',
                        background:  i === 0 ? 'var(--orange-bg)' : 'transparent',
                        cursor: 'pointer',
                      }}
                    >
                      {m}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setPaid(true)}
                  className="btn-primary w-full justify-center text-sm"
                  style={{ padding: 11 }}
                >
                  <i className="ti ti-lock-open" aria-hidden="true" />
                  ادفع واستلم ملفاتك
                </button>
                <p className="text-xs text-center mt-2" style={{ color: 'var(--dim)' }}>
                  المبلغ محجوز لدى Wonder حتى تأكيد الاستلام
                </p>
              </div>
            ) : (
              /* Unlocked */
              <div
                className="wonder-card rounded-xl p-5 text-center"
                style={{ borderColor: 'var(--green)' }}
              >
                <div className="text-3xl mb-2" style={{ color: 'var(--green)' }}>
                  <i className="ti ti-circle-check" aria-hidden="true" />
                </div>
                <p className="text-sm font-bold mb-1" style={{ color: 'var(--green)' }}>
                  تم الدفع بنجاح
                </p>
                <p className="text-xs mb-3" style={{ color: 'var(--mut)' }}>
                  تم تحويل المبلغ للمصوّر
                </p>
                <p className="text-lg font-bold" style={{ color: 'var(--txt)' }}>
                  {PROJECT.currency} {PROJECT.amount.toLocaleString()}
                </p>
              </div>
            )}

            {/* Project info */}
            <div className="wonder-card rounded-xl p-5">
              <h3 className="text-xs font-bold mb-3" style={{ color: 'var(--txt)' }}>تفاصيل المشروع</h3>
              {[
                { label: 'عدد الملفات', value: `${PROJECT.files.length} ملف` },
                { label: 'حجم التخزين', value: '~4.2 GB' },
                { label: 'آخر تحديث',   value: 'قبل ٣٠ دقيقة' },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between text-xs py-1.5 border-b last:border-b-0"
                     style={{ borderColor: 'var(--bord)' }}>
                  <span style={{ color: 'var(--mut)' }}>{label}</span>
                  <span style={{ color: 'var(--txt)' }}>{value}</span>
                </div>
              ))}
            </div>

            {/* ── Review box — shows only after payment ── */}
            {paid && !reviewSubmitted && (
              <div
                className="wonder-card rounded-xl p-5 border"
                style={{ borderColor: 'var(--teal)' }}
              >
                <h3 className="text-sm font-bold mb-1" style={{ color: 'var(--txt)' }}>
                  قيّمي المصوّر
                </h3>
                <p className="text-xs mb-4" style={{ color: 'var(--mut)' }}>
                  شاركي تجربتك — التقييم اختياري
                </p>
                {/* Stars */}
                <div className="flex gap-2 mb-3 justify-center">
                  {[1,2,3,4,5].map((s) => (
                    <button
                      key={s}
                      onClick={() => setRating(s)}
                      className="text-2xl transition-all"
                      style={{ background: 'none', border: 'none', cursor: 'pointer',
                                color: s <= rating ? 'var(--orange)' : 'var(--dim)' }}
                      aria-label={`${s} نجوم`}
                    >
                      ★
                    </button>
                  ))}
                </div>
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  className="wonder-input mb-3 resize-none"
                  rows={3}
                  placeholder="اكتبي تعليقاً (اختياري)..."
                />
                <button
                  onClick={submitReview}
                  disabled={!rating}
                  className="btn-secondary w-full justify-center text-sm"
                  style={{ padding: 9, opacity: rating ? 1 : 0.4 }}
                >
                  إرسال التقييم
                </button>
              </div>
            )}

            {/* Review submitted */}
            {reviewSubmitted && (
              <div
                className="wonder-card rounded-xl p-5 text-center"
                style={{ borderColor: 'var(--teal)' }}
              >
                <div className="text-2xl mb-2" style={{ color: 'var(--teal-l)' }}>
                  <i className="ti ti-star-filled" aria-hidden="true" />
                </div>
                <p className="text-sm font-bold mb-1" style={{ color: 'var(--txt)' }}>شكراً على تقييمك!</p>
                <div className="flex justify-center gap-0.5 text-lg" style={{ color: 'var(--orange)' }}>
                  {'★'.repeat(rating)}
                  {'☆'.repeat(5 - rating)}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  )
}
