'use client'

import { useEffect, useState } from 'react'
import { Menu, HeartHandshake, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { SITE, waLink } from '@/lib/site'

const LINKS = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#apropos', label: 'À propos' },
  { href: '#programmes', label: 'Programmes' },
  { href: '#actualites', label: 'Actualités' },
  { href: '#galerie', label: 'Galerie' },
  { href: '#contact', label: 'Contact' },
]

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur shadow-md'
          : 'bg-gradient-to-b from-black/45 to-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-3">
          {/* Logo + nom */}
          <button
            onClick={() => go('#accueil')}
            className="flex items-center gap-2.5 min-w-0 text-left"
            aria-label="Aller à l’accueil"
          >
            <img
              src="/images/logo-luvhes.jpg"
              alt="Logo ONGD LUVHES FAMILLE ESENGO"
              className="h-11 w-11 sm:h-12 sm:w-12 rounded-full object-cover ring-2 ring-white shadow"
            />
            <span className="min-w-0">
              <span
                className={`block font-extrabold leading-tight truncate text-sm sm:text-base ${
                  scrolled ? 'text-[#14213d]' : 'text-white'
                }`}
              >
                ONGD LUVHES
              </span>
              <span
                className={`block text-[11px] sm:text-xs font-medium truncate ${
                  scrolled ? 'text-[#c8102e]' : 'text-amber-300'
                }`}
              >
                FAMILLE ESENGO
              </span>
            </span>
          </button>

          {/* Navigation desktop */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Navigation principale">
            {LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className={`px-3 py-2 rounded-full text-sm font-semibold transition-colors ${
                  scrolled
                    ? 'text-[#14213d] hover:bg-red-50 hover:text-[#c8102e]'
                    : 'text-white/90 hover:bg-white/15 hover:text-white'
                }`}
              >
                {l.label}
              </button>
            ))}
            <Button
              onClick={() => go('#faire-un-don')}
              className="ml-2 rounded-full bg-[#c8102e] hover:bg-[#a50d26] text-white shadow-lg"
            >
              <HeartHandshake className="mr-1.5 h-4 w-4" />
              Faire un don
            </Button>
          </nav>

          {/* Menu mobile */}
          <div className="lg:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Ouvrir le menu"
                  className={scrolled ? 'text-[#14213d]' : 'text-white hover:bg-white/15'}
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-white">
                <SheetHeader className="border-b">
                  <SheetTitle className="flex items-center gap-2 text-[#14213d]">
                    <img
                      src="/images/logo-luvhes.jpg"
                      alt="Logo LUVHES"
                      className="h-9 w-9 rounded-full object-cover"
                    />
                    ONGD LUVHES FAMILLE ESENGO
                  </SheetTitle>
                </SheetHeader>
                <nav className="mt-4 flex flex-col gap-1 px-4" aria-label="Navigation mobile">
                  {LINKS.map((l) => (
                    <button
                      key={l.href}
                      onClick={() => go(l.href)}
                      className="text-left px-3 py-3 rounded-lg text-sm font-semibold text-[#14213d] hover:bg-red-50 hover:text-[#c8102e] transition-colors"
                    >
                      {l.label}
                    </button>
                  ))}
                  <div className="mt-3 space-y-2 border-t pt-4">
                    {SITE.whatsapp.map((n) => (
                      <a
                        key={n}
                        href={waLink(n)}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-green-50 text-sm font-semibold text-green-700 hover:bg-green-100"
                      >
                        <Phone className="h-4 w-4" /> WhatsApp {n}
                      </a>
                    ))}
                    <Button
                      onClick={() => go('#faire-un-don')}
                      className="w-full rounded-full bg-[#c8102e] hover:bg-[#a50d26]"
                    >
                      <HeartHandshake className="mr-1.5 h-4 w-4" /> Faire un don
                    </Button>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
