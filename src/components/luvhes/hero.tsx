'use client'

import { HeartHandshake, Users, GraduationCap, HandHeart, ArrowRight, Facebook } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SITE } from '@/lib/site'

export default function Hero() {
  const go = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="accueil"
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-[#14213d]"
      aria-label="Accueil"
    >
      {/* Fond décoratif aux couleurs de la marque */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-br from-[#14213d] via-[#1a2b52] to-[#0e1830]" />
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#c8102e]/25 blur-3xl" />
        <div className="absolute bottom-0 -left-32 h-96 w-96 rounded-full bg-[#f5b301]/20 blur-3xl" />
        <div className="absolute top-1/3 left-1/2 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />
        {/* Motif discret */}
        <svg className="absolute inset-0 h-full w-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.6" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-24 sm:py-32 w-full">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] items-center">
          {/* Texte */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-3.5 py-1.5 ring-1 ring-white/20 mb-5 sm:mb-6">
              <HandHeart className="h-4 w-4 shrink-0 text-amber-300" />
              <span className="text-[11px] sm:text-sm font-semibold tracking-wide text-amber-200">
                ONG de développement — République Démocratique du Congo
              </span>
            </div>

            <h1 className="text-[2.4rem] leading-[1.05] sm:text-5xl xl:text-6xl font-black leading-[1.08] text-white">
              ONGD <span className="text-[#f5b301]">LUVHES</span>
              <br />
              <span className="text-white">FAMILLE </span>
              <span className="text-[#e63946]">ESENGO</span>
            </h1>

            <p className="mt-4 text-lg sm:text-xl font-semibold text-blue-100/90">
              {SITE.tagline}
            </p>

            <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-200/85">
              « Esengo » signifie <strong className="text-white">joie</strong> : nous œuvrons pour
              que chaque famille congolaise retrouve la joie de vivre à travers la solidarité,
              l’éducation, la santé et l’autonomisation des femmes et des jeunes.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
              <Button
                onClick={() => go('#faire-un-don')}
                size="lg"
                className="w-full sm:w-auto justify-center rounded-full bg-[#c8102e] hover:bg-[#a50d26] text-white text-base shadow-xl shadow-red-900/30"
              >
                <HeartHandshake className="mr-2 h-5 w-5" />
                Faire un don
              </Button>
              <Button
                onClick={() => go('#apropos')}
                size="lg"
                variant="outline"
                className="w-full sm:w-auto justify-center rounded-full border-white/40 bg-white/10 text-white hover:bg-white hover:text-[#14213d] text-base backdrop-blur"
              >
                Découvrir nos actions
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            {/* Points d'action */}
            <div className="mt-8 sm:mt-10 grid grid-cols-2 gap-2.5 sm:gap-3 max-w-2xl">
              {[
                { icon: Users, label: 'Familles' },
                { icon: GraduationCap, label: 'Éducation' },
                { icon: HandHeart, label: 'Solidarité' },
                { icon: HeartHandshake, label: 'Espoir' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2.5 rounded-xl bg-white/8 ring-1 ring-white/15 px-3 py-2.5 backdrop-blur"
                >
                  <item.icon className="h-5 w-5 text-[#f5b301] shrink-0" />
                  <span className="text-sm font-semibold text-white/90">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Carte logo + Facebook */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#c8102e]/40 via-transparent to-[#f5b301]/40 rounded-[2.5rem] blur-2xl" aria-hidden="true" />
            <div className="relative rounded-[2rem] bg-white/10 backdrop-blur-xl ring-1 ring-white/25 p-8 sm:p-10 shadow-2xl">
              <img
                src="/images/logo-luvhes.jpg"
                alt="Logo de l’ONGD LUVHES FAMILLE ESENGO : trois silhouettes familiales protégées par un cœur formé d’une main et d’un arc"
                className="mx-auto w-44 h-44 sm:w-52 sm:h-52 rounded-full object-cover ring-4 ring-white/70 shadow-2xl"
              />
              <p className="mt-6 text-center text-white font-extrabold text-lg leading-snug">
                ONGD LUVHES FAMILLE ESENGO
              </p>
              <p className="mt-1 text-center text-sm text-blue-100/80">
                Aimer • Protéger • Élever
              </p>
              <div className="mt-6 flex justify-center">
                <a
                  href={SITE.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1877f2] px-5 py-2.5 text-sm font-bold text-white shadow-lg hover:bg-[#0f63c4] transition-colors"
                >
                  <Facebook className="h-4 w-4" />
                  Suivez-nous sur Facebook
                </a>
              </div>
              <p className="mt-3 text-center text-[11px] text-blue-100/70">
                Toutes nos actualités Facebook s’affichent automatiquement sur ce site.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Vague de séparation */}
      <div className="absolute bottom-0 inset-x-0" aria-hidden="true">
        <svg viewBox="0 0 1440 90" className="w-full h-14 sm:h-20" preserveAspectRatio="none">
          <path
            fill="#ffffff"
            d="M0,64 C240,96 480,16 720,32 C960,48 1200,80 1440,48 L1440,90 L0,90 Z"
          />
        </svg>
      </div>
    </section>
  )
}
