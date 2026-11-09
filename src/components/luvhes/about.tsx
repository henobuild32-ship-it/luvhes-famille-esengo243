'use client'

import { Target, Eye, Gem, MapPin, UserRound } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { SITE } from '@/lib/site'

const VALEURS = [
  { name: 'Amour', desc: 'Chaque personne est accueillie avec chaleur et dignité.' },
  { name: 'Solidarité', desc: 'Nous nous levons ensemble, personne n’est laissé de côté.' },
  { name: 'Intégrité', desc: 'Transparence totale dans la gestion des dons et des projets.' },
  { name: 'Espérance', desc: '« Esengo » — la joie — guide chacune de nos actions.' },
]

export default function About() {
  return (
    <section id="apropos" className="bg-white py-14 sm:py-20" aria-label="À propos">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* En-tête de section */}
        <div className="mx-auto max-w-3xl text-center">
          <Badge className="rounded-full bg-red-50 text-[#c8102e] ring-1 ring-red-100 hover:bg-red-50 px-4 py-1.5 text-sm">
            Qui sommes-nous
          </Badge>
          <h2 className="mt-4 text-3xl sm:text-4xl font-black text-[#14213d]">
            À propos de l’ONGD LUVHES FAMILLE ESENGO
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600">
            Une organisation congolaise née de l’amour de la famille, au service des familles
            et des communautés de la République Démocratique du Congo.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:items-center">
          {/* Texte principal */}
          <div className="space-y-5">
            <h3 className="text-2xl font-extrabold text-[#14213d]">
              Notre histoire, notre raison d’être
            </h3>
            <p className="text-slate-700 leading-relaxed">
              <strong>ONGD LUVHES FAMILLE ESENGO</strong> est une Organisation Non
              Gouvernementale de Développement (ONGD) congolaise. Son nom porte sa mission :
              <strong> LUVHES</strong>, l’engagement envers la famille, et{' '}
              <strong>ESENGO</strong>, « la joie » en lingala — car une famille soutenue est une
              famille qui sourit à nouveau.
            </p>
            <p className="text-slate-700 leading-relaxed">
              Nous accompagnons les familles vulnérables, les femmes, les enfants et les jeunes
              dans leur quotidien : soutien scolaire, promotion de la santé, aide alimentaire,
              autonomisation économique et sensibilisation communautaire. Nos actions sont menées
              au plus près des communautés, en partenariat avec les autorités locales, les églises
              et les bonnes volontés.
            </p>
            <p className="text-slate-700 leading-relaxed">
              Reconnue comme ONGD en République Démocratique du Congo, l’organisation vit grâce
              aux dons de personnes de bonne volonté, aux cotisations des membres et aux
              partenariats. Chaque contribution est comptabilisée avec transparence et utilisée
              là où le besoin est le plus grand.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              <Badge variant="outline" className="rounded-full border-[#14213d]/20 text-[#14213d] px-3 py-1">
                <MapPin className="mr-1 h-3.5 w-3.5" /> {SITE.country}
              </Badge>
              <Badge variant="outline" className="rounded-full border-[#14213d]/20 text-[#14213d] px-3 py-1">
                <UserRound className="mr-1 h-3.5 w-3.5" /> {SITE.representativeRole} : {SITE.representative}
              </Badge>
            </div>
          </div>

          {/* Mission / Vision / Valeurs */}
          <div className="space-y-4">
            <div className="rounded-2xl bg-gradient-to-r from-[#c8102e] to-[#a50d26] p-[1.5px] shadow-lg">
              <div className="rounded-2xl bg-white p-6 flex gap-4">
                <div className="shrink-0 rounded-xl bg-red-50 p-3 h-fit">
                  <Target className="h-6 w-6 text-[#c8102e]" />
                </div>
                <div>
                  <h4 className="font-extrabold text-[#14213d]">Notre mission</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    Promouvoir le bien-être de la famille congolaise par l’éducation, la santé,
                    la solidarité et l’autonomisation économique des femmes et des jeunes.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-r from-[#f5b301] to-[#d99a00] p-[1.5px] shadow-lg">
              <div className="rounded-2xl bg-white p-6 flex gap-4">
                <div className="shrink-0 rounded-xl bg-amber-50 p-3 h-fit">
                  <Eye className="h-6 w-6 text-[#b98200]" />
                </div>
                <div>
                  <h4 className="font-extrabold text-[#14213d]">Notre vision</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    Une RDC où chaque famille vit dans la joie (esengo), la dignité et la paix,
                    où aucun enfant, aucune veuve et aucun vulnérable n’est abandonné.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-r from-[#1e4fa3] to-[#14213d] p-[1.5px] shadow-lg">
              <div className="rounded-2xl bg-white p-6 flex gap-4">
                <div className="shrink-0 rounded-xl bg-blue-50 p-3 h-fit">
                  <Gem className="h-6 w-6 text-[#1e4fa3]" />
                </div>
                <div className="w-full">
                  <h4 className="font-extrabold text-[#14213d]">Nos valeurs</h4>
                  <ul className="mt-2 space-y-1.5">
                    {VALEURS.map((v) => (
                      <li key={v.name} className="text-sm text-slate-600 leading-relaxed">
                        <span className="font-bold text-[#14213d]">{v.name} :</span> {v.desc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Objectifs */}
        <div className="mt-16">
          <h3 className="text-center text-2xl font-extrabold text-[#14213d]">Nos objectifs</h3>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              'Soutenir les familles vulnérables : orphelins, veuves, personnes âgées et personnes vivant avec un handicap.',
              'Favoriser la scolarisation et l’encadrement des enfants défavorisés.',
              'Promouvoir la santé communautaire, l’hygiène et la nutrition.',
              'Renforcer l’autonomisation économique des femmes et des jeunes par la formation et les AGR.',
            ].map((obj, i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-100 bg-slate-50/70 p-5 hover:shadow-md hover:border-red-100 transition-all"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#c8102e] text-white font-black text-sm">
                  {i + 1}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{obj}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
