'use client'

import {
  GraduationCap,
  HeartPulse,
  Utensils,
  Sparkles,
  HandHeart,
  Users2,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'

const PROGRAMMES = [
  {
    icon: GraduationCap,
    color: '#1e4fa3',
    bg: 'bg-blue-50',
    title: 'Éducation & encadrement',
    desc: 'Soutien scolaire, kits scolaires, frais d’école pour les orphelins et enfants défavorisés, alphabétisation et suivi des apprenants.',
  },
  {
    icon: HeartPulse,
    color: '#c8102e',
    bg: 'bg-red-50',
    title: 'Santé communautaire',
    desc: 'Sensibilisation à l’hygiène, accompagnement des malades vers les centres de santé, campagnes de prévention et dons de médicaments essentiels.',
  },
  {
    icon: Utensils,
    color: '#b98200',
    bg: 'bg-amber-50',
    title: 'Sécurité alimentaire & nutrition',
    desc: 'Distributions alimentaires aux familles en détresse, promotion du maraîchage familial et lutte contre la malnutrition infantile.',
  },
  {
    icon: Sparkles,
    color: '#9333ea',
    bg: 'bg-purple-50',
    title: 'Autonomisation femmes & jeunes',
    desc: 'Formations professionnelles, activités génératrices de revenus (AGR), micro-crédits solidaires et mentorat pour l’entrepreneuriat local.',
  },
  {
    icon: HandHeart,
    color: '#0f766e',
    bg: 'bg-teal-50',
    title: 'Aide d’urgence & solidarité',
    desc: 'Assistance aux sinistrés (inondations, déplacements), soutien aux veuves, aux personnes âgées et aux personnes vivant avec un handicap.',
  },
  {
    icon: Users2,
    color: '#c2410c',
    bg: 'bg-orange-50',
    title: 'Famille & cohésion sociale',
    desc: 'Sensibilisation au vivre-ensemble, médiation familiale, protection de l’enfant et promotion de la paix dans les communautés.',
  },
]

export default function Programs() {
  return (
    <section id="programmes" className="bg-slate-50 py-20 sm:py-24" aria-label="Programmes">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <Badge className="rounded-full bg-amber-50 text-[#b98200] ring-1 ring-amber-100 hover:bg-amber-50 px-4 py-1.5 text-sm">
            Nos actions
          </Badge>
          <h2 className="mt-4 text-3xl sm:text-4xl font-black text-[#14213d]">
            Nos domaines d’intervention
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600">
            Des programmes concrets, pensés pour les besoins réels des familles congolaises.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROGRAMMES.map((p) => (
            <article
              key={p.title}
              className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`inline-flex rounded-xl ${p.bg} p-3.5`}>
                <p.icon className="h-7 w-7" style={{ color: p.color }} />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-[#14213d]">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
