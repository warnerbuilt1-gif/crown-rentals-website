import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useId, useRef, useState } from 'react'
import { PhoneNumber } from './PhoneLink'
import ReserveButton from './ReserveButton'
import { SITE_NAME } from '../config/site'

const navItems = [
  { href: '/equipment', label: 'Equipment' },
  { href: '/attachments', label: 'Attachments' },
  { href: '/#how-it-works', label: 'How It Works' },
  { href: '/contractors', label: 'Contractors' },
]

export default function HomeHeader() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const menuRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const root = menuRef.current
    const focusable = root ? Array.from(root.querySelectorAll<HTMLElement>('a, button')) : []
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    first?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
        return
      }
      if (event.key !== 'Tab' || focusable.length === 0) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="site-header home-header">
      <div className="header-bar home-header-bar">
        <Link href="/" className="header-brand" aria-label={SITE_NAME}>
          <Image src="/crown-mark.webp" alt="" width={110} height={99} className="header-mark" priority />
          <span className="header-wordmark metal-text">{SITE_NAME}</span>
        </Link>

        <nav className="header-nav home-header-nav" aria-label="Primary">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-tools home-header-tools">
          <PhoneNumber className="home-header-phone" />
          <ReserveButton className="btn-primary home-header-reserve">Reserve</ReserveButton>
          <button
            ref={toggleRef}
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {open ? (
        <div className="mobile-nav-layer" ref={menuRef}>
          <nav id={menuId} className="mobile-nav" aria-label="Mobile">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <PhoneNumber />
          </nav>
        </div>
      ) : null}
    </header>
  )
}
