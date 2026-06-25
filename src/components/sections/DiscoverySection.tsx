'use client'

import { useState } from 'react'
import Link from 'next/link'

const CATEGORIES = ['الكل', 'أعراس', 'تجاري', 'بورتريه', 'منتجات', 'فيديو', 'جرافيك', 'هوية بصرية']
const STAR_FILTERS = [
  { label: 'الكل', value: 0 },
  { label: '4+',   value: 4   },
  { label: '4.5+', value: 4.5 },
  { label: '5.0',  value: 5   },
]

const CREATORS = [
  {
    id: '1', name: 'أحمد الزهراني', city: 'الرياض', country: 'السعودية',
    initials: 'أز', avatarColor: 'teal',
    cats: ['أعراس', 'بورتريه'], rating: 4.9, clients: 134, years: 6,
    price: 3000, currency: 'SAR', available: true, featured: true,
  },
  {
    id: '2', name: 'لينا خليل', city: 'بيروت', country: 'لبنان',
    initials: 'لخ', avatarColor: 'orange',
    cats: ['جرافيك', 'هوية بصرية'], rating: 4.8, clients: 72, years: 5,
    price: 600, currency: 'USD', available: true, featured: false,
  },
  {
    id: '3', name: 'Sara Mitchell', city: 'Dubai', country: 'UAE',
    initials: 'SM', avatarColor: 'teal',
    cats: ['تجاري', 'منتجات'], rating: 4.9, clients: 98, years: 9,
    price: 5000, currency: 'AED', available: true, featured: false,
  },
  {
    id: '4', name: 'Mohammed Al-Amin', city: 'Kuwait City', country: 'Kuwait',
    initials: 'MA', avatarColor: 'orange',
    cats: ['بورتريه', 'تجاري'], rating: 4.6, clients: 47, years: 7,
    price: 300, currency: 'KWD', available: false, featured: false,
  },
]

export default function DiscoverySection() {
  const [activeCat,   setActiveCat]   = useState('الكل')
  const [activeStars, setActiveStars] = useState(0)
  const [sortBy,      setSortBy]      = useState('featured')

  const filtered = CREATORS
    .filter((c) => activeCat === 'الكل' || c.cats.includes(activeCat))
    .filter((c) => c.rating >= activeStars)
    .sort((a, b) => {
      if (sortBy === 'featured') return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.rating - a.rating
      if (sortBy === 'rating')   return b.rating - a.rating
      if (sortBy === 'clients')  return b.clients - a.clients
      return 0
    })

  return (
    <section className="py-16 px-5 max-w-5xl mx-auto section-divider">
      <p className="text-xs font-bold uppercase tracking-widest text-center mb-2"
         style={{ color: 'var(--teal-l)', letterSpacing: '0.1em' }}>
        المبدعون
      </p>
      <h2 className="text-2xl font-bold text-center mb-6" style={{ color: 'var(--txt)' }}>
        اكتشف أفضل المصورين ومصممي الجرافيك
      </h2>

      {/* Filters */}
      <div
        className="rounded-xl p-4 mb-6 flex flex-wrap gap-3 items-center"
        style={{ background: 'var(--surf)', border: '0.5px solid var(--bord)' }}
      >
        {/* Category pills */}
        <div className="flex flex-wrap gap-1.5 flex-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className="text-xs px-3 py-1.5 rounded-full border transition-all"
              style={{
                background:   activeCat === cat ? 'rgba(43,168,200,0.15)' : 'transparent',
                borderColor:  activeCat === cat ? 'var(--teal)'           : 'var(--bord2)',
                color:        activeCat === cat ? 'var(--teal-l)'         : 'var(--mut)',
                cursor: 'pointer',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="w-px h-5 flex-shrink-0" style={{ background: 'var(--bord2)' }} />

        {/* Stars */}
        <div className="flex gap-1.5 items-center">
          <span className="text-xs" style={{ color: 'var(--mut)' }}>التقييم:</span>
          {STAR_FILTERS.map((sf) => (
            <button
              key={sf.value}
              onClick={() => setActiveStars(sf.value)}
              className="text-xs px-2 py-1 rounded-full border transition-all flex items-center gap-0.5"
              style={{
                background:  activeStars === sf.value ? 'var(--orange-bg)' : 'transparent',
                borderColor: activeStars === sf.value ? 'rgba(232,148,58,0.4)' : 'var(--bord2)',
                color:       activeStars === sf.value ? 'var(--orange)'    : 'var(--mut)',
                cursor: 'pointer',
              }}
            >
              {sf.value > 0 && <span style={{ color: 'var(--orange)' }}>★</span>}
              {sf.label}
            </button>
          ))}
        </div>

        <div className="w-px h-5 flex-shrink-0" style={{ background: 'var(--bord2)' }} />

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="text-xs px-2 py-1.5 rounded-lg border"
          style={{
            background: 'var(--card)', borderColor: 'var(--bord2)',
            color: 'var(--txt)', cursor: 'pointer', outline: 'none',
          }}
        >
          <option value="featured">المميزون أولاً</option>
          <option value="rating">الأعلى تقييماً</option>
          <option value="clients">الأكثر عملاء</option>
        </select>
      </div>

      {/* Results info */}
      <div className="flex items-center justify-between mb-4 text-xs" style={{ color: 'var(--mut)' }}>
        <span>عرض <strong style={{ color: 'var(--txt)' }}>{filtered.length}</strong> مبدع</span>
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
          style={{ background: 'var(--orange-bg)', color: 'var(--orange)' }}
        >
          <i className="ti ti-crown text-xs" aria-hidden="true" />
          المميزون يظهرون دائماً في الأعلى
        </div>
      </div>

      {/* Creator Cards */}
      <div className="grid sm:grid-cols-2 gap-4">
        {filtered.map((c) => (
          <div
            key={c.id}
            className="wonder-card rounded-xl overflow-hidden"
            style={{ borderColor: c.featured ? 'var(--orange)' : 'var(--bord)' }}
          >
            {c.featured && (
              <div
                className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold"
                style={{ background: 'var(--orange)', color: '#fff' }}
              >
                <i className="ti ti-crown text-xs" aria-hidden="true" />
                مبدع مميز — باقة الوكالة
              </div>
            )}
            <div className="p-4">
              {/* Top row */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                    style={{
                      background: c.avatarColor === 'teal' ? 'var(--teal-bg)'   : 'var(--orange-bg)',
                      color:      c.avatarColor === 'teal' ? 'var(--teal-l)'    : 'var(--orange)',
                    }}
                  >
                    {c.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold" style={{ color: 'var(--txt)' }}>{c.name}</p>
                    <p className="text-xs flex items-center gap-1" style={{ color: 'var(--mut)' }}>
                      <i className="ti ti-map-pin text-xs" aria-hidden="true" />
                      {c.city}، {c.country}
                    </p>
                  </div>
                </div>
                <span
                  className="text-xs px-2 py-0.5 rounded-full border"
                  style={{
                    background: c.available ? 'var(--green-bg)'              : 'rgba(216,90,48,0.1)',
                    borderColor:c.available ? 'rgba(29,158,117,0.25)'        : 'rgba(216,90,48,0.2)',
                    color:      c.available ? 'var(--green)'                 : 'var(--red)',
                  }}
                >
                  {c.available ? 'متاح' : 'مشغول'}
                </span>
              </div>

              {/* Stars */}
              <div className="flex items-center gap-1.5 mb-2">
                <span className="stars text-xs">{'★'.repeat(Math.floor(c.rating))}</span>
                <span className="text-xs font-bold" style={{ color: 'var(--txt)' }}>{c.rating}</span>
                <span className="text-xs" style={{ color: 'var(--mut)' }}>({c.clients} عميل عبر Wonder)</span>
              </div>

              {/* Category tags */}
              <div className="flex flex-wrap gap-1.5 mb-3">
                {c.cats.map((cat) => (
                  <span
                    key={cat}
                    className="text-xs px-2 py-0.5 rounded-full border"
                    style={{ background: 'var(--teal-bg)', borderColor: 'rgba(43,168,200,0.2)', color: 'var(--teal-l)' }}
                  >
                    {cat}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="flex border-t pt-3" style={{ borderColor: 'var(--bord)' }}>
                {[
                  { value: c.clients, label: 'عميل Wonder', orange: c.featured },
                  { value: `${c.currency} ${c.price.toLocaleString()}`, label: 'يبدأ من' },
                  { value: `${c.years} سنوات`, label: 'خبرة' },
                ].map((stat, i) => (
                  <div key={i} className="flex-1 text-center" style={{ borderRight: i < 2 ? '0.5px solid var(--bord)' : undefined }}>
                    <p className="text-sm font-bold" style={{ color: stat.orange ? 'var(--orange)' : 'var(--teal-l)' }}>
                      {stat.value}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--mut)' }}>{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="px-4 pb-4 flex gap-2">
              <button
                className="flex-1 text-xs py-1.5 rounded-lg border"
                style={{ borderColor: 'var(--teal)', background: 'var(--teal-bg)', color: 'var(--teal-l)', cursor: 'pointer' }}
              >
                معرض الأعمال
              </button>
              <button
                className="flex-1 text-xs py-1.5 rounded-lg border-none font-bold"
                style={{
                  background: c.featured ? 'var(--orange)' : 'var(--teal)',
                  color: '#fff',
                  cursor: 'pointer',
                }}
              >
                تواصل
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-6">
        <Link
          href="/photographers"
          className="btn-outline text-sm"
        >
          عرض جميع المبدعين
        </Link>
      </div>
    </section>
  )
}
