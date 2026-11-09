'use client'

// ============================================================
// PAGE PARTENAIRES (institutionnels, techniques, financiers)
// ============================================================
import { Building2, Globe, Wrench, Landmark, Network } from 'lucide-react'
import { PageHero, EmptyState, ListSkeleton } from '@/components/site/ui'
import { usePublicData } from '@/lib/client'

const TYPES: Record<string, { label: string; icon: React.ComponentType<{ className?: string }>; className: string }> = {
  INSTITUTIONNEL: { label: 'Partenaire institutionnel', icon: Landmark, className: 'bg-blue-50 text-[#1e4fa3] ring-blue-200' },
  TECHNIQUE: { label: 'Partenaire technique', icon: Wrench, className: 'bg-amber-50 text-[#b98200] ring-amber-200' },
  FINANCIER: { label: 'Partenaire financier', icon: Network, className: 'bg-green-50 text-green-700 ring-green-200' },
}

export default function PartenairesPage() {
  const { data, isLoading } = usePublicData('partners')
  const items = data?.items || []
  const groups = ['INSTITUTIONNEL', 'TECHNIQUE', 'FINANCIER'].filter((t) =>
    items.some((p) => String(p.type) === t),
  )

  return (
    <>
      <PageHero
        badge="Partenariats"
        title="Nos partenaires"
        subtitle="Des organisations qui croient à la même chose que nous : les familles congolaises méritent l’espoir et le développement."
        image="/images/terrain/foire-communautaire.jpg"
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {isLoading ? (
            <ListSkeleton count={6} />
          ) : items.length === 0 ? (
            <EmptyState
              icon={<Building2 className="h-7 w-7" />}
              title="Partenaires à venir"
              description="La liste de nos partenaires institutionnels, techniques et financiers sera publiée prochainement."
            />
          ) : (
            <div className="space-y-12">
              {groups.map((type) => {
                const meta = TYPES[type]
                const list = items.filter((p) => String(p.type) === type)
                return (
                  <div key={type}>
                    <h2 className="flex items-center gap-2 text-lg font-black text-[#14213d]">
                      <meta.icon className="h-5 w-5 text-[#c8102e]" />
                      {meta.label}s
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-500">
                        {list.length}
                      </span>
                    </h2>
                    <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {list.map((p) => (
                        <article
                          key={String(p.id)}
                          className="flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 card-lift"
                        >
                          <div className="flex items-center gap-3">
                            {p.logo ? (
                              <img
                                src={String(p.logo)}
                                alt={`Logo ${String(p.name)}`}
                                loading="lazy"
                                className="h-12 w-12 rounded-xl object-contain ring-1 ring-slate-100"
                              />
                            ) : (
                              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-[#14213d]">
                                <Building2 className="h-6 w-6" />
                              </div>
                            )}
                            <div className="min-w-0">
                              <h3 className="truncate font-extrabold text-[#14213d]">{String(p.name)}</h3>
                              <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ring-1 ${meta.className}`}>
                                {meta.label}
                              </span>
                            </div>
                          </div>
                          {p.description && (
                            <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                              {String(p.description)}
                            </p>
                          )}
                          {p.website && (
                            <a
                              href={String(p.website)}
                              target="_blank"
                              rel="noreferrer"
                              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#1e4fa3] hover:underline"
                            >
                              <Globe className="h-4 w-4" /> Site web
                            </a>
                          )}
                        </article>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          <div className="mt-14 rounded-3xl bg-slate-50 p-8 text-center ring-1 ring-slate-100">
            <h2 className="text-xl font-black text-[#14213d]">Vous souhaitez devenir partenaire ?</h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
              Nous collaborons avec des institutions, des entreprises et des associations qui partagent
              notre engagement pour les familles. Contactez-nous pour construire un partenariat.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
