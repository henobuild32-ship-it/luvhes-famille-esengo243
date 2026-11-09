'use client'

// ============================================================
// PAGE PARTENAIRES (institutionnels, techniques, financiers)
// + Formulaire « Devenir partenaire de LUVHES FAMILLE ESENGO »
//   envoyé directement par WhatsApp.
// ============================================================
import { useState } from 'react'
import { Building2, Globe, Wrench, Landmark, Network, Loader2, CheckCircle2, Send, Handshake } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { PageHero, EmptyState, ListSkeleton } from '@/components/site/ui'
import { usePublicData } from '@/lib/client'
import { SITE, waMessageLink } from '@/lib/site'

const TYPES: Record<string, { label: string; icon: React.ComponentType<{ className?: string }>; className: string }> = {
  INSTITUTIONNEL: { label: 'Partenaire institutionnel', icon: Landmark, className: 'bg-blue-50 text-[#1e4fa3] ring-blue-200' },
  TECHNIQUE: { label: 'Partenaire technique', icon: Wrench, className: 'bg-amber-50 text-[#b98200] ring-amber-200' },
  FINANCIER: { label: 'Partenaire financier', icon: Network, className: 'bg-green-50 text-green-700 ring-green-200' },
}

const PARTNERSHIP_TYPES = [
  { value: 'Institutionnel', label: 'Partenariat institutionnel' },
  { value: 'Technique', label: 'Partenariat technique' },
  { value: 'Financier', label: 'Partenariat financier' },
  { value: 'À discuter', label: 'À discuter ensemble' },
]

export default function PartenairesPage() {
  const { data, isLoading } = usePublicData('partners')
  const items = data?.items || []
  const groups = ['INSTITUTIONNEL', 'TECHNIQUE', 'FINANCIER'].filter((t) =>
    items.some((p) => String(p.type) === t),
  )

  const [type, setType] = useState('Institutionnel')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [fallbackUrl, setFallbackUrl] = useState('')

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (sending) return
    const f = new FormData(e.currentTarget)
    const g = (k: string) => String(f.get(k) || '').trim()

    const lines = [
      '*DEMANDE DE PARTENARIAT*',
      `Organisation : ${g('orgName') || '—'}`,
      `Type de partenariat souhaité : ${type}`,
      `Personne de contact : ${g('contactName') || '—'}${g('contactRole') ? ` (${g('contactRole')})` : ''}`,
      `Téléphone : ${g('phone') || '—'}`,
      g('email') ? `E-mail : ${g('email')}` : null,
      g('city') ? `Ville / Pays : ${g('city')}` : null,
      '',
      'Présentation de l’organisation :',
      g('about') || '—',
      '',
      'Proposition de partenariat :',
      g('proposal') || '—',
    ].filter((l) => l !== null)

    const message = lines.join('\n')
    const url = waMessageLink(SITE.formWhatsapp, message)
    setFallbackUrl(url)

    // Ouverture de WhatsApp dans le geste utilisateur (non bloqué)
    window.open(url, '_blank', 'noopener')

    // Archive la demande dans la base (silencieux, ne bloque jamais l'envoi)
    setSending(true)
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: g('orgName') || g('contactName') || 'Partenaire',
          email: g('email') || undefined,
          phone: g('phone') || undefined,
          subject: `Demande de partenariat (${type})`,
          message: message.replace(/\*/g, ''),
        }),
      })
    } catch {
      /* la demande reste envoyée par WhatsApp */
    } finally {
      setSending(false)
      setSent(true)
    }
  }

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
        </div>
      </section>

      {/* ------- Devenir partenaire : formulaire envoyé par WhatsApp ------- */}
      <section id="devenir-partenaire" className="bg-slate-50 py-14 sm:py-20" aria-label="Devenir partenaire">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#c8102e]/10 px-4 py-1.5 text-sm font-bold text-[#c8102e]">
              <Handshake className="h-4 w-4" /> Devenir partenaire de LUVHES FAMILLE ESENGO
            </span>
            <h2 className="mt-4 text-2xl sm:text-3xl font-black text-[#14213d]">
              Construisons ensemble un partenariat
            </h2>
            <p className="mx-auto mt-3 max-w-xl leading-relaxed text-slate-600">
              Remplissez le formulaire ci-dessous : votre demande sera envoyée directement sur notre
              WhatsApp ({SITE.formWhatsapp}) et notre équipe vous répondra très vite.
            </p>
          </div>

          {sent ? (
            <div className="mt-10 rounded-3xl bg-green-50 p-8 text-center ring-1 ring-green-200 anim-scale-in">
              <CheckCircle2 className="mx-auto h-14 w-14 text-green-600" />
              <h3 className="mt-4 text-xl font-black text-[#14213d]">Demande prête pour WhatsApp !</h3>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">
                Si WhatsApp ne s’est pas ouvert automatiquement, appuyez sur le bouton ci-dessous
                pour envoyer votre demande au {SITE.formWhatsapp}.
              </p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={fallbackUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25d366] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#1eb857]"
                >
                  <Send className="h-4 w-4" /> Envoyer sur WhatsApp
                </a>
                <Button
                  variant="outline"
                  onClick={() => setSent(false)}
                  className="rounded-full border-green-300 text-green-700 hover:bg-green-100"
                >
                  Remplir une autre demande
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-10 space-y-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100 sm:p-8" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="orgName">Nom de l’organisation *</Label>
                  <Input id="orgName" name="orgName" required minLength={2} maxLength={150} className="bg-white" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="ptype">Type de partenariat souhaité</Label>
                  <Select name="ptype" value={type} onValueChange={setType}>
                    <SelectTrigger id="ptype" className="bg-white" aria-label="Type de partenariat">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {PARTNERSHIP_TYPES.map((t) => (
                        <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="contactName">Personne de contact *</Label>
                  <Input id="contactName" name="contactName" required minLength={2} maxLength={150} className="bg-white" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="contactRole">Fonction</Label>
                  <Input id="contactRole" name="contactRole" maxLength={150} placeholder="Directeur, coordinatrice…" className="bg-white" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="p-phone">Téléphone / WhatsApp *</Label>
                  <Input id="p-phone" name="phone" required minLength={6} maxLength={60} placeholder="+243 …" className="bg-white" autoComplete="tel" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="p-email">E-mail</Label>
                  <Input id="p-email" name="email" type="email" maxLength={200} className="bg-white" autoComplete="email" />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="city">Ville / Pays</Label>
                  <Input id="city" name="city" maxLength={150} placeholder="Ex. : Kinshasa, RDC" className="bg-white" />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="about">Présentation de votre organisation</Label>
                  <Textarea id="about" name="about" rows={3} maxLength={3000} placeholder="Mission, domaines d’action, expérience…" className="bg-white" />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="proposal">Votre proposition de partenariat *</Label>
                  <Textarea id="proposal" name="proposal" rows={4} required minLength={5} maxLength={5000} placeholder="Comment souhaitez-vous collaborer avec nous ?" className="bg-white" />
                </div>
              </div>
              <Button
                type="submit"
                disabled={sending}
                className="w-full rounded-full bg-[#25d366] hover:bg-[#1eb857] text-white shadow-lg h-12 text-base sm:w-auto sm:px-10"
              >
                {sending ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Préparation…
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-5 w-5" /> Envoyer ma demande par WhatsApp
                  </>
                )}
              </Button>
              <p className="text-xs leading-relaxed text-slate-400">
                En cliquant, WhatsApp s’ouvre avec votre demande pré-remplie : il ne reste qu’à
                appuyer sur « Envoyer » dans l’application. Aucune information n’est publiée sur le site.
              </p>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
