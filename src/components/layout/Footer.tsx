import Link from 'next/link'

const links = {
  'المنتج':   ['كيف يعمل', 'الأسعار', 'المبدعون', 'المميزات'],
  'الشركة':   ['من نحن', 'المدونة', 'تواصل معنا', 'الشراكات'],
  'الدعم':    ['مركز المساعدة', 'سياسة الخصوصية', 'شروط الاستخدام', 'الأمان'],
}

export default function Footer() {
  return (
    <footer
      className="border-t"
      style={{ background: 'var(--surf)', borderColor: 'var(--bord)' }}
    >
      <div className="max-w-6xl mx-auto px-5 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <img
              src="/images/wonder-icon.png"
              alt="Wonder"
              className="h-10 w-auto mb-4"
            />
            <p className="text-sm" style={{ color: 'var(--mut)', lineHeight: '1.7' }}>
              نافذة استلام وتسليم آمنة للمصورين ومصممي الجرافيك.
            </p>
            <div className="flex gap-3 mt-4">
              {['ti-brand-twitter', 'ti-brand-instagram', 'ti-brand-linkedin'].map((icon) => (
                <a
                  key={icon}
                  href="#"
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                  style={{ background: 'var(--card)', color: 'var(--mut)' }}
                >
                  <i className={`ti ${icon} text-sm`} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Groups */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <h3 className="text-sm font-bold mb-3" style={{ color: 'var(--txt)' }}>
                {group}
              </h3>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-sm transition-colors hover:text-[var(--teal-l)]"
                      style={{ color: 'var(--mut)' }}
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="mt-10 pt-6 border-t flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderColor: 'var(--bord)' }}
        >
          <p className="text-xs" style={{ color: 'var(--dim)' }}>
            © 2025 Wonder. جميع الحقوق محفوظة.
          </p>
          <div className="flex gap-4">
            {['ar', 'en'].map((lang) => (
              <button
                key={lang}
                className="text-xs transition-colors hover:text-[var(--teal-l)]"
                style={{ color: 'var(--dim)', background: 'none', border: 'none', cursor: 'pointer' }}
              >
                {lang === 'ar' ? 'العربية' : 'English'}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
