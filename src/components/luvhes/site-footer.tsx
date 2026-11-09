'use client'

import { Facebook, Mail, Phone, HeartHandshake, Lock } from 'lucide-react'
import { SITE, waLink } from '@/lib/site'

export default function SiteFooter() {
  const go = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="mt-auto bg-[#0e1830] text-slate-300" aria-label="Pied de page">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Identité */}
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/images/logo-luvhes.jpg"
                alt="Logo ONGD LUVHES FAMILLE ESENGO"
                className="h-14 w-14 rounded-full object-cover ring-2 ring-amber-400/60"
              />
              <div>
                <p className="font-extrabold text-white leading-tight">ONGD LUVHES</p>
                <p className="text-sm font-semibold text-amber-300">FAMILLE ESENGO</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {SITE.description}
            </p>
            <a
              href={SITE.facebook}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#1877f2] px-4 py-2 text-sm font-bold text-white hover:bg-[#0f63c4] transition-colors"
            >
              <Facebook className="h-4 w-4" /> Page Facebook
            </a>
          </div>

          {/* Navigation */}
          <nav aria-label="Liens rapides">
            <p className="font-extrabold text-white">Navigation</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                ['#apropos', 'À propos'],
                ['#programmes', 'Programmes'],
                ['#actualites', 'Actualités'],
                ['#galerie', 'Galerie'],
                ['#faire-un-don', 'Faire un don'],
                ['#contact', 'Contact'],
              ].map(([href, label]) => (
                <li key={href}>
                  <button onClick={() => go(href)} className="text-slate-400 hover:text-amber-300 transition-colors">
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contacts */}
          <div>
            <p className="font-extrabold text-white">Contact</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <UserRoundIcon />
                <span>
                  {SITE.representative}
                  <span className="block text-xs text-slate-500">Représentante — {SITE.country}</span>
                </span>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-2.5 text-slate-400 hover:text-amber-300">
                  <Mail className="h-4 w-4 shrink-0" /> {SITE.email}
                </a>
              </li>
              {SITE.whatsapp.map((n) => (
                <li key={n}>
                  <a href={waLink(n)} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 text-slate-400 hover:text-amber-300">
                    <Phone className="h-4 w-4 shrink-0" /> {n}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* LUVHES 2026 — signature de fin */}
        <div className="mt-12 border-t border-white/10 pt-8 text-center">
          <p className="text-3xl sm:text-4xl font-black tracking-[0.25em] text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-red-400 to-amber-300 select-none">
            LUVHES 2026
          </p>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-500">
            © {SITE.year} {SITE.name} — Tous droits réservés · Fait avec
            <HeartHandshake className="h-3.5 w-3.5 text-[#c8102e]" />
            pour les familles de la RDC
          </p>
          <a
            href="#admin"
            className="mt-3 inline-flex items-center gap-1 text-[11px] text-slate-600 hover:text-slate-400"
            title="Administration du site"
          >
            <Lock className="h-3 w-3" /> Administration
          </a>
        </div>
      </div>
    </footer>
  )
}

function UserRoundIcon() {
  return (
    <svg
      className="mt-0.5 h-4 w-4 shrink-0 text-slate-500"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}
