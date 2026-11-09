'use client'

// ============================================================
// PAGE FAIRE UN DON — objectif réel, total des dons vérifiés,
// compte bancaire UBA, promesse enregistrée (aucun paiement simulé).
// ============================================================
import { useState } from 'react'
import { Landmark, Copy, CheckCircle2, Loader2, HeartHandshake, ShieldCheck, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'
import { PageHero } from '@/components/site/ui'
import { useStats } from '@/lib/client'
import { SITE, waLink } from '@/lib/site'

const METHODS = [
  { value: 'VIREMENT', label: 'Virement bancaire (UBA)' },
  { value: 'ESPECES', label: 'Versement en espèces' },
  { value: 'MOBILE', label: 'Mobile money' },
  { value: 'AUTRE', label: 'Autre moyen' },
]

export default function DonPage() {
  const { toast } = useToast()
  const { data } = useStats()
  const s = data?.stats
  const goal = s?.goal || 0
  const raised = s?.raised || 0
  const currency = s?.currency || 'USD'
  const pct = goal > 0 ? Math.min(100, Math.round((raised / goal) * 100)) : 0

  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [method, setMethod] = useState('VIREMENT')

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submitting) return
    const form = new FormData(e.currentTarget)
    const amount = Number(form.get('amount'))
    if (!Number.isFinite(amount) || amount <= 0) {
      toast({ title: 'Montant invalide', description: 'Saisissez un montant supérieur à 0.', variant: 'destructive' })
      return
    }
    setSubmitting(true)
    try {
      const res = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          donorName: form.get('donorName'),
          donorContact: form.get('donorContact'),
          amount,
          currency: form.get('currency'),
          method,
          note: form.get('note'),
        }),
      })
      const json = (await res.json()) as { ok: boolean; error?: string }
      if (!json.ok) throw new Error(json.error || 'Envoi impossible.')
      setDone(true)
      toast({
        title: 'Promesse enregistrée !',
        description: 'Merci ! Nos équipes vérifieront la réception de votre contribution.',
      })
    } catch (err) {
      toast({
        title: 'Envoi impossible',
        description: err instanceof Error ? err.message : 'Réessayez.',
        variant: 'destructive',
      })
    } finally {
      setSubmitting(false)
    }
  }

  const copyAccount = async () => {
    try {
      await navigator.clipboard.writeText(SITE.bank.account)
      toast({ title: 'Numéro de compte copié', description: `${SITE.bank.name} — ${SITE.bank.account}` })
    } catch {
      toast({
        title: 'Compte UBA',
        description: `${SITE.bank.account} — copiez ce numéro manuellement.`,
      })
    }
  }

  return (
    <>
      <PageHero
        badge="Soutenir"
        title="Faire un don"
        subtitle="Chaque contribution est enregistrée, vérifiée et utilisée là où le besoin est le plus grand — avec transparence."
        image="/images/terrain/visite-vulnerables-1.png"
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-5">
            {/* Colonne principale : objectif + formulaire */}
            <div className="space-y-8 lg:col-span-3">
              {/* Objectif financier */}
              <div className="rounded-3xl p-[1.5px]" style={{ background: 'var(--luvhes-gradient-red)' }}>
                <div className="rounded-3xl bg-white p-6 sm:p-8">
                  <h2 className="flex items-center gap-2 text-lg font-black text-[#14213d]">
                    <HeartHandshake className="h-5 w-5 text-[#c8102e]" /> Objectif financier en cours
                  </h2>
                  {s?.donationMessage && (
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{s.donationMessage}</p>
                  )}
                  <div className="mt-6">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="text-3xl font-black text-[#c8102e]">
                          {new Intl.NumberFormat('fr-FR').format(raised)} {currency}
                        </p>
                        <p className="text-xs font-semibold text-slate-500">contributions vérifiées à ce jour</p>
                      </div>
                      <p className="text-right text-sm font-bold text-slate-500">
                        Objectif : {new Intl.NumberFormat('fr-FR').format(goal)} {currency}
                      </p>
                    </div>
                    <div className="mt-3 h-3.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${pct}%`, background: 'var(--luvhes-gradient-red)', animation: 'luvhes-progress 1.2s ease' }}
                        role="progressbar"
                        aria-valuenow={pct}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`Progression de l’objectif : ${pct}%`}
                      />
                    </div>
                    <p className="mt-2 text-right text-xs font-black text-[#c8102e]">{pct}% atteint</p>
                  </div>
                </div>
              </div>

              {/* Formulaire de contribution */}
              {done ? (
                <div className="rounded-3xl bg-green-50 p-8 text-center ring-1 ring-green-200 anim-scale-in">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-green-600" />
                  <h2 className="mt-4 text-xl font-black text-[#14213d]">Merci pour votre générosité !</h2>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">
                    Votre promesse de contribution a été enregistrée. Après réception effective du
                    virement ou du versement, elle sera vérifiée et comptabilisée par notre
                    responsable financier. Conservez votre preuve de dépôt.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setDone(false)}
                    className="mt-6 rounded-full border-green-300 text-green-700 hover:bg-green-100"
                  >
                    Enregistrer une autre contribution
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={onSubmit}
                  className="space-y-5 rounded-3xl bg-slate-50 p-6 ring-1 ring-slate-100 sm:p-8"
                  noValidate
                >
                  <h2 className="text-lg font-black text-[#14213d]">Enregistrer ma contribution</h2>
                  <p className="text-xs leading-relaxed text-slate-500">
                    Aucun paiement en ligne n’est demandé ici : ce formulaire enregistre votre
                    promesse pour le suivi transparent des contributions.
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="donorName">Nom / organisation *</Label>
                      <Input id="donorName" name="donorName" required minLength={2} maxLength={150} className="bg-white" />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="donorContact">Contact (téléphone ou e-mail)</Label>
                      <Input id="donorContact" name="donorContact" maxLength={200} className="bg-white" />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="amount">Montant *</Label>
                      <Input
                        id="amount"
                        name="amount"
                        type="number"
                        min="0.5"
                        step="any"
                        required
                        placeholder="Ex. : 50"
                        className="bg-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="currency">Devise</Label>
                      <Select name="currency" defaultValue="USD">
                        <SelectTrigger id="currency" className="bg-white" aria-label="Devise">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="USD">USD — Dollar</SelectItem>
                          <SelectItem value="CDF">CDF — Franc congolais</SelectItem>
                          <SelectItem value="EUR">EUR — Euro</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="methodSelect">Moyen de contribution</Label>
                      <Select name="method" value={method} onValueChange={setMethod}>
                        <SelectTrigger id="methodSelect" className="bg-white" aria-label="Moyen de contribution">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {METHODS.map((m) => (
                            <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="note">Message (facultatif)</Label>
                      <Input id="note" name="note" maxLength={2000} placeholder="À affecter à… / anonyme…" className="bg-white" />
                    </div>
                  </div>
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-full bg-[#c8102e] hover:bg-[#a50d26] text-white shadow-lg h-12 text-base sm:w-auto sm:px-10"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Enregistrement…
                      </>
                    ) : (
                      <>
                        <HeartHandshake className="mr-2 h-5 w-5" /> Enregistrer ma promesse
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>

            {/* Colonne latérale : coordonnées bancaires */}
            <aside className="space-y-5 lg:col-span-2">
              <div className="rounded-3xl p-[1.5px]" style={{ background: 'var(--luvhes-gradient-gold)' }}>
                <div className="rounded-3xl bg-white p-6">
                  <h2 className="flex items-center gap-2 font-black text-[#14213d]">
                    <Landmark className="h-5 w-5 text-[#b98200]" /> Compte de l’organisation
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">
                    Effectuez votre virement ou votre versement sur le compte officiel, puis
                    enregistrez votre promesse ci-contre pour le suivi.
                  </p>
                  <div className="mt-4 space-y-2 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-100">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Banque</p>
                    <p className="font-extrabold text-[#14213d]">{SITE.bank.name}</p>
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Numéro de compte</p>
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono text-lg font-black tracking-wider text-[#c8102e]">
                        {SITE.bank.account}
                      </p>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={copyAccount}
                        className="shrink-0 rounded-full border-[#14213d]/20"
                        aria-label="Copier le numéro de compte"
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="pt-1 text-xs text-slate-500">{SITE.bank.purpose}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-slate-50 p-6 ring-1 ring-slate-100">
                <h3 className="flex items-center gap-2 font-black text-[#14213d]">
                  <ShieldCheck className="h-5 w-5 text-green-600" /> Transparence
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600">
                  <li>· Chaque contribution reçue est enregistrée et vérifiée par le responsable financier.</li>
                  <li>· Les dons anonymes sont acceptés ; vos données ne sont jamais publiées.</li>
                  <li>· Un reçu peut être établi sur simple demande par e-mail ou WhatsApp.</li>
                  <li>· Les paiements en ligne seront ajoutés uniquement lorsqu’un prestataire sécurisé sera configuré.</li>
                </ul>
              </div>

              <div className="rounded-3xl bg-[#0e1830] p-6 text-white">
                <h3 className="flex items-center gap-2 font-black">
                  <Phone className="h-5 w-5 text-amber-300" /> Une question ?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Contactez la représentante de l’organisation :
                </p>
                <div className="mt-3 space-y-2">
                  {SITE.whatsapp.map((n) => (
                    <a
                      key={n}
                      href={waLink(n)}
                      target="_blank"
                      rel="noreferrer"
                      className="block rounded-lg bg-white/10 px-3 py-2 text-sm font-bold text-amber-300 hover:bg-white/20"
                    >
                      {n}
                    </a>
                  ))}
                  <a href={`mailto:${SITE.email}`} className="block break-all px-1 text-sm text-slate-300 hover:text-amber-300">
                    {SITE.email}
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
