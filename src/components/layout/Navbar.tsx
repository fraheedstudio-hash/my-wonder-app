'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{ background: 'var(--surf)', borderColor: 'var(--bord)' }}
    >
      <nav className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <img
            src="/images/wonder-logo.png"
            alt="Wonder"
            className="h-9 w-auto object-contain"
          />
        </Link>

        {/* Desktop Links */}
        <div
          className="hidden md:flex items-center gap-7 text-sm"
          style={{ color: 'var(--mut)' }}
        >
          <Link href="/how-it-works" className="hover:text-[var(--txt)] transition-colors">
            كيف يعمل
          </Link>
          <Link href="/photographers" className="hover:text-[var(--txt)] transition-colors">
            المبدعون
          </Link>
          <Link href="/pricing" className="hover:text-[var(--txt)] transition-colors">
            الأسعار
          </Link>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-2">
          <Link href="/login" className="btn-ghost text-sm">
            دخول
          </Link>
          <Link href="/signup" className="btn-secondary text-sm">
            ابدأ مجاناً
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2"
          style={{ color: 'var(--mut)' }}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="القائمة"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="md:hidden px-5 py-4 border-t flex flex-col gap-4 animate-slide-up"
          style={{ background: 'var(--surf)', borderColor: 'var(--bord)' }}
        >
          {['كيف يعمل', 'المبدعون', 'الأسعار'].map((item) => (
            <Link
              key={item}
              href="#"
              className="text-sm py-2 border-b"
              style={{ color: 'var(--mut)', borderColor: 'var(--bord)' }}
              onClick={() => setMobileOpen(false)}
            >
              {item}
            </Link>
          ))}
          <div className="flex gap-2 pt-2">
            <Link href="/login"  className="btn-ghost text-sm flex-1 text-center">دخول</Link>
            <Link href="/signup" className="btn-secondary text-sm flex-1 text-center">ابدأ مجاناً</Link>
          </div>
        </div>
      )}
    </header>
  )
}
