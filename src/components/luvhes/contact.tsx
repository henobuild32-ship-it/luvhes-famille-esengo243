'use client'

import { useState } from 'react'
import {
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  UserRound,
  Landmark,
  Copy,
  Send,
  HeartHandshake,
  Loader2,
  CheckCircle2,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { useToast } from '@/hooks/use-toast'
import { SITE, waLink } from '@/lib/site'

export default function Contact() {
  const { toast } = useToast()
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const json = await res.json()
      if (!json.ok) throw new Error(json.error || 'Erreur')
      setSent(true)
      setForm({ name: '', email: '', phone: '', subject: '', message: '' })
      toast({
        title: 'Message envoyé',
        description: 'Merci ! Nous vous répondrons très rapidement.',
      })
    } catch (err) {
      toast({
        title: 'Échec de l’envoi',
        description: err instanceof Error ? err.message : 'Réessayez plus tard.',
        variant: 'destructive',
      })
    } finally {
      setSending(false)
    }
  }

  const copyAccount = async () => {
    try {
      await navigator.clipboard.writeText(SITE.bank.account)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
      toast({ title: 'Numéro de compte copié', description: SITE.bank.account })
    } catch {
      toast({ title: 'Copie impossible', description: 'Copiez manuellement : ' + SITE.bank.account })
    }
  }

  return (
    <section id="contact" className="bg-white py-14 sm:py-20" aria-label="Contact">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <Badge className="rounded-full bg-green-50 text-green-700 ring-1 ring-green-100 hover:bg-green-50 px-4 py-1.5 text-sm">
            Nous écrire
          </Badge>
          <h2 className="mt-4 text-3xl sm:text-4xl font-black text-[#14213d]">Contact & dons</h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600">
            Une question, un soutien, un partenariat ? L’équipe de l’ONGD LUVHES FAMILLE
            ESENGO est à votre écoute.
          </p>
        </div>

        {/* Bloc don */}
        <div id="faire-un-don" className="mt-12 scroll-mt-24">
          <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl shadow-xl ring-1 ring-red-100">
            <div className="bg-gradient-to-r from-[#c8102e] to-[#a50d26] px-6 py-5 sm:px-8">
              <h3 className="flex items-center gap-2.5 text-xl font-extrabold text-white">
                <HeartHandshake className="h-6 w-6" />
                Soutenez nos actions — Faire un don
              </h3>
              <p className="mt-1 text-sm text-red-50/90">
                Votre don finance la scolarité, la santé et l’alimentation des familles vulnérables.
              </p>
            </div>
            <div className="grid gap-6 bg-white px-6 py-6 sm:grid-cols-[1fr_auto] sm:items-center sm:px-8">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-slate-100 p-3">
                  <Landmark className="h-6 w-6 text-[#14213d]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-500">{SITE.bank.name} — {SITE.bank.purpose}</p>
                  <p className="mt-1 text-2xl font-black tracking-wide text-[#14213d]">
                    {SITE.bank.account}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Bénéficiaire : {SITE.name} / {SITE.representative}
                  </p>
                </div>
              </div>
              <Button
                onClick={copyAccount}
                variant="outline"
                className="rounded-full border-[#c8102e]/30 text-[#c8102e] hover:bg-red-50"
              >
                {copied ? <CheckCircle2 className="mr-2 h-4 w-4 text-green-600" /> : <Copy className="mr-2 h-4 w-4" />}
                {copied ? 'Copié !' : 'Copier le numéro'}
              </Button>
            </div>
          </div>
        </div>

        {/* Coordonnées + formulaire */}
        <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Coordonnées */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#14213d] p-2.5">
                  <UserRound className="h-5 w-5 text-amber-300" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {SITE.representativeRole}
                  </p>
                  <p className="font-extrabold text-[#14213d]">{SITE.representative}</p>
                </div>
              </div>
            </div>

            <a
              href={`mailto:${SITE.email}`}
              className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-5 hover:shadow-md transition-shadow"
            >
              <div className="rounded-xl bg-[#c8102e]/10 p-2.5">
                <Mail className="h-5 w-5 text-[#c8102e]" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Email</p>
                <p className="truncate font-bold text-[#14213d]">{SITE.email}</p>
              </div>
            </a>

            <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="rounded-xl bg-green-100 p-2.5">
                  <MessageCircle className="h-5 w-5 text-green-700" />
                </div>
                <p className="font-extrabold text-[#14213d]">Contacts WhatsApp</p>
              </div>
              <div className="space-y-2">
                {SITE.whatsapp.map((n) => (
                  <a
                    key={n}
                    href={waLink(n)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 rounded-xl bg-green-50 px-4 py-3 font-bold text-green-800 hover:bg-green-100 transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    {n}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-5">
              <div className="rounded-xl bg-amber-100 p-2.5">
                <MapPin className="h-5 w-5 text-[#b98200]" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Pays</p>
                <p className="font-bold text-[#14213d]">{SITE.country}</p>
              </div>
            </div>
          </div>

          {/* Formulaire */}
          <form onSubmit={submit} className="rounded-3xl border border-slate-100 bg-slate-50/60 p-6 sm:p-8">
            <h3 className="text-xl font-extrabold text-[#14213d]">Envoyez-nous un message</h3>
            <p className="mt-1 text-sm text-slate-500">
              Votre message arrive directement à l’équipe de l’ONGD.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="c-name">Nom complet *</Label>
                <Input
                  id="c-name"
                  required
                  minLength={2}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Votre nom"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="c-phone">Téléphone / WhatsApp</Label>
                <Input
                  id="c-phone"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+243 …"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="c-email">Email</Label>
                <Input
                  id="c-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="vous@exemple.com"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="c-subject">Objet</Label>
                <Input
                  id="c-subject"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Don, partenariat, information…"
                />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="c-message">Message *</Label>
                <Textarea
                  id="c-message"
                  required
                  minLength={5}
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Écrivez votre message ici…"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={sending}
              size="lg"
              className="mt-6 w-full rounded-full bg-[#c8102e] hover:bg-[#a50d26] text-base"
            >
              {sending ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Envoi en cours…
                </>
              ) : (
                <>
                  <Send className="mr-2 h-5 w-5" /> Envoyer le message
                </>
              )}
            </Button>

            {sent && (
              <p className="mt-3 flex items-center justify-center gap-1.5 text-sm font-semibold text-green-700">
                <CheckCircle2 className="h-4 w-4" /> Message bien reçu. Merci pour votre confiance !
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
