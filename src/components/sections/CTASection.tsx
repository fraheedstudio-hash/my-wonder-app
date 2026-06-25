import Link from 'next/link'

export default function CTASection() {
  return (
    <section className="py-20 px-5 text-center section-divider" style={{ background: 'var(--surf)' }}>
      <h2 className="text-3xl font-bold mb-3" style={{ color: 'var(--txt)' }}>
        جاهز تحمي أعمالك؟
      </h2>
      <p className="text-sm mb-8 mx-auto max-w-sm" style={{ color: 'var(--mut)' }}>
        انضم لآلاف المصورين ومصممي الجرافيك الذين استردوا حقوقهم مع Wonder
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link href="/signup"  className="btn-primary">ابدأ مجاناً الآن</Link>
        <Link href="/contact" className="btn-outline">تحدث مع فريقنا</Link>
      </div>
    </section>
  )
}
