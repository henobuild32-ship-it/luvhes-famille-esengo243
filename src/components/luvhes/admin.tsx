'use client'

import { useCallback, useEffect, useState } from 'react'
import {
  ArrowLeft,
  Facebook,
  RefreshCw,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  KeyRound,
  Link2,
  Unplug,
  Loader2,
  Info,
  Eye,
  EyeOff,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { useToast } from '@/hooks/use-toast'
import { formatDate } from '@/lib/site'

type AdminConfig = {
  facebookPageId: string
  facebookPageName: string
  facebookUsername: string
  facebookAppId: string
  facebookAppSecret: string
  hasToken: boolean
  tokenType: string
  tokenExp: string | null
  lastSyncAt: string | null
  lastSyncStatus: string | null
  lastSyncError: string | null
}

export default function AdminPanel({ onBack }: { onBack: () => void }) {
  const { toast } = useToast()
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [authed, setAuthed] = useState<boolean | null>(null)

  const [config, setConfig] = useState<AdminConfig | null>(null)
  const [form, setForm] = useState({
    pageId: '',
    token: '',
    appId: '',
    appSecret: '',
    exchange: true,
  })
  const [busy, setBusy] = useState<string | null>(null)
  const [newPassword, setNewPassword] = useState('')

  const loadState = useCallback(
    async (pwd: string) => {
      const res = await fetch('/api/admin/facebook', {
        headers: { 'x-admin-password': pwd },
        cache: 'no-store',
      })
      const json = await res.json()
      if (res.status === 401 || !json.ok) {
        setAuthed(false)
        if (json.error) toast({ title: 'Accès refusé', description: json.error, variant: 'destructive' })
        return
      }
      setAuthed(true)
      const c = json.config as AdminConfig
      setConfig(c)
      setForm((f) => ({
        ...f,
        pageId: c.facebookPageId || '',
        token: '',
        appId: c.facebookAppId || '',
        appSecret: c.facebookAppSecret || '',
      }))
    },
    [toast],
  )

  // Restaure la session admin depuis sessionStorage
  useEffect(() => {
    const saved = sessionStorage.getItem('luvhes-admin-pwd')
    if (saved) {
      setPassword(saved)
      loadState(saved)
    } else {
      setAuthed(false)
    }
  }, [loadState])

  const login = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy('login')
    await loadState(password)
    if (authed !== true) {
      // loadState a déjà positionné authed ; on persiste si succès
      if (sessionStorage.getItem('luvhes-admin-pwd')) sessionStorage.setItem('luvhes-admin-pwd', password)
    }
    setBusy(null)
  }

  useEffect(() => {
    if (authed) sessionStorage.setItem('luvhes-admin-pwd', password)
  }, [authed, password])

  const call = async (action: string, extra: Record<string, unknown> = {}) => {
    setBusy(action)
    try {
      const res = await fetch('/api/admin/facebook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-password': password },
        body: JSON.stringify({ action, ...extra }),
      })
      const json = await res.json()
      if (!json.ok) {
        toast({ title: 'Échec', description: json.error || 'Erreur inconnue', variant: 'destructive' })
        return null
      }
      return json
    } catch (err) {
      toast({
        title: 'Erreur réseau',
        description: err instanceof Error ? err.message : 'Réessayez.',
        variant: 'destructive',
      })
      return null
    } finally {
      setBusy(null)
    }
  }

  const onTest = async () => {
    const r = await call('test', { pageId: form.pageId, token: form.token })
    if (r) toast({ title: 'Connexion réussie', description: `Page trouvée : ${r.name} (${r.id})` })
  }

  const onSave = async () => {
    const r = await call('save', {
      pageId: form.pageId,
      token: form.token,
      appId: form.appId,
      appSecret: form.appSecret,
      exchangeIfPossible: form.exchange,
    })
    if (r) {
      toast({
        title: 'Page Facebook connectée',
        description: `${r.pageName} — ${r.synced} publication(s) synchronisée(s).`,
      })
      await loadState(password)
    }
  }

  const onSync = async () => {
    const r = await call('sync')
    if (r) toast({ title: 'Synchronisation terminée', description: `${r.synced} publication(s).` })
  }

  const onDisconnect = async () => {
    const r = await call('disconnect')
    if (r) {
      toast({ title: 'Page déconnectée' })
      await loadState(password)
    }
  }

  const onChangePassword = async () => {
    const r = await call('password', { currentPassword: password, newPassword })
    if (r) {
      toast({ title: 'Mot de passe mis à jour' })
      sessionStorage.setItem('luvhes-admin-pwd', newPassword)
      setPassword(newPassword)
      setNewPassword('')
    }
  }

  // ---------- Écran de connexion ----------
  if (authed === false) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0e1830] px-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-[#14213d]">
              <ShieldCheck className="h-7 w-7 text-amber-300" />
            </div>
            <CardTitle className="text-xl font-extrabold text-[#14213d]">
              Administration — ONGD LUVHES
            </CardTitle>
            <p className="text-sm text-slate-500">Espace réservé aux gestionnaires du site.</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={login} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="admin-pwd">Mot de passe administrateur</Label>
                <div className="relative">
                  <Input
                    id="admin-pwd"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Mot de passe"
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                    aria-label="Afficher/masquer le mot de passe"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <p className="text-xs text-slate-400">
                  Mot de passe par défaut : <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono">luvhes2026</code> — pensez à le changer après connexion.
                </p>
              </div>
              <Button type="submit" disabled={busy === 'login'} className="w-full rounded-full bg-[#c8102e] hover:bg-[#a50d26]">
                {busy === 'login' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <KeyRound className="mr-2 h-4 w-4" />}
                Se connecter
              </Button>
              <Button type="button" variant="ghost" onClick={onBack} className="w-full rounded-full text-slate-500">
                <ArrowLeft className="mr-2 h-4 w-4" /> Retour au site
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (authed === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0e1830]">
        <Loader2 className="h-8 w-8 animate-spin text-amber-300" />
      </div>
    )
  }

  // ---------- Tableau de bord admin ----------
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="bg-[#0e1830] pb-16 pt-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <img src="/images/logo-luvhes.jpg" alt="Logo LUVHES" className="h-11 w-11 rounded-full object-cover ring-2 ring-amber-400/60" />
              <div>
                <p className="font-extrabold text-white">Administration du site</p>
                <p className="text-xs text-slate-400">ONGD LUVHES FAMILLE ESENGO</p>
              </div>
            </div>
            <Button variant="outline" onClick={onBack} className="rounded-full border-white/40 bg-transparent text-white hover:bg-white hover:text-[#14213d]">
              <ArrowLeft className="mr-2 h-4 w-4" /> Voir le site
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto -mt-10 max-w-4xl px-4 sm:px-6 pb-20 space-y-6">
        {/* Statut */}
        <Card className="shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg text-[#14213d]">
              <Facebook className="h-5 w-5 text-[#1877f2]" /> Connexion Facebook
              {config?.facebookPageName ? (
                <Badge className="ml-2 bg-green-100 text-green-800 hover:bg-green-100">
                  <CheckCircle2 className="mr-1 h-3.5 w-3.5" /> Connectée
                </Badge>
              ) : (
                <Badge variant="outline" className="ml-2 text-slate-500">
                  <XCircle className="mr-1 h-3.5 w-3.5" /> Non connectée
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {config?.facebookPageName ? (
              <div className="grid gap-2 sm:grid-cols-2">
                <p><span className="font-semibold text-slate-500">Page :</span> <strong className="text-[#14213d]">{config.facebookPageName}</strong></p>
                <p><span className="font-semibold text-slate-500">ID :</span> <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">{config.facebookPageId}</code></p>
                <p>
                  <span className="font-semibold text-slate-500">Dernière synchro :</span>{' '}
                  {config.lastSyncAt ? formatDate(config.lastSyncAt) : 'jamais'}
                  {config.lastSyncStatus === 'ok' ? (
                    <CheckCircle2 className="ml-1 inline h-4 w-4 text-green-600" />
                  ) : config.lastSyncStatus === 'error' ? (
                    <XCircle className="ml-1 inline h-4 w-4 text-red-600" />
                  ) : null}
                </p>
                <p><span className="font-semibold text-slate-500">Jeton :</span> {config.hasToken ? (config.tokenType === 'long' ? 'longue durée (~60 j)' : 'page') : '—'}{config.tokenExp ? ` · expire le ${formatDate(config.tokenExp)}` : ''}</p>
                {config.lastSyncError && (
                  <p className="sm:col-span-2 rounded-lg bg-red-50 p-3 text-xs text-red-700 ring-1 ring-red-100">
                    {config.lastSyncError}
                  </p>
                )}
              </div>
            ) : (
              <p className="text-slate-600">
                Connectez la page Facebook officielle de l’ONGD : après connexion, toutes les
                publications, photos et vidéos s’affichent automatiquement sur le site (rubriques
                Actualités et Galerie), et les nouvelles publications apparaissent en quelques
                minutes — ou en quelques secondes si le webhook est activé.
              </p>
            )}
          </CardContent>
        </Card>

        {/* Formulaire de connexion Facebook */}
        <Card className="shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-[#14213d]">
              {config?.facebookPageName ? 'Modifier la connexion' : 'Connecter la page Facebook'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="fb-page-id">ID de la page Facebook *</Label>
                <Input
                  id="fb-page-id"
                  value={form.pageId}
                  onChange={(e) => setForm({ ...form, pageId: e.target.value })}
                  placeholder="ex. 123456789012345"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="fb-token">Jeton d’accès (Access Token) *</Label>
                <Input
                  id="fb-token"
                  type="password"
                  value={form.token}
                  onChange={(e) => setForm({ ...form, token: e.target.value })}
                  placeholder={config?.hasToken ? '•••••• (laisser vide pour conserver)' : 'EAAG…'}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="fb-app-id">App ID (optionnel — conversion longue durée)</Label>
                <Input
                  id="fb-app-id"
                  value={form.appId}
                  onChange={(e) => setForm({ ...form, appId: e.target.value })}
                  placeholder="1234567890"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="fb-app-secret">App Secret (optionnel)</Label>
                <Input
                  id="fb-app-secret"
                  type="password"
                  value={form.appSecret}
                  onChange={(e) => setForm({ ...form, appSecret: e.target.value })}
                  placeholder={config?.facebookAppSecret ? '•••••• (déjà enregistré)' : 'secret de l’application'}
                />
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-blue-50/60 p-4 ring-1 ring-blue-100">
              <div className="pr-4">
                <p className="text-sm font-bold text-[#14213d]">Convertir automatiquement en jeton longue durée (~60 jours)</p>
                <p className="text-xs text-slate-500">
                  Nécessite App ID + App Secret. Recommandé pour éviter les expirations fréquentes.
                </p>
              </div>
              <Switch checked={form.exchange} onCheckedChange={(v) => setForm({ ...form, exchange: v })} />
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Button onClick={onTest} disabled={busy !== null || !form.pageId || !form.token} variant="outline" className="rounded-full">
                {busy === 'test' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Link2 className="mr-2 h-4 w-4" />}
                Tester la connexion
              </Button>
              <Button onClick={onSave} disabled={busy !== null || !form.pageId || (!form.token && !config?.hasToken)} className="rounded-full bg-[#1877f2] hover:bg-[#0f63c4]">
                {busy === 'save' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ShieldCheck className="mr-2 h-4 w-4" />}
                Enregistrer & synchroniser
              </Button>
              <Button onClick={onSync} disabled={busy !== null || !config?.hasToken} variant="outline" className="rounded-full border-[#1877f2]/30 text-[#1877f2]">
                {busy === 'sync' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
                Synchroniser maintenant
              </Button>
              {config?.hasToken && (
                <Button onClick={onDisconnect} disabled={busy !== null} variant="outline" className="rounded-full border-red-200 text-red-600 hover:bg-red-50">
                  <Unplug className="mr-2 h-4 w-4" /> Déconnecter
                </Button>
              )}
            </div>

            {/* Guide pas à pas */}
            <div className="rounded-xl bg-slate-50 p-5 ring-1 ring-slate-200">
              <p className="flex items-center gap-2 font-bold text-[#14213d]">
                <Info className="h-4 w-4" /> Comment obtenir l’ID et le jeton ? (5 minutes)
              </p>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-600">
                <li>
                  Allez sur <a href="https://developers.facebook.com/tools/explorer/" target="_blank" rel="noreferrer" className="font-semibold text-[#1877f2] hover:underline">Graph API Explorer</a> (compte Facebook administrateur de la page).
                </li>
                <li>Choisissez votre application (ou créez-en une sur <a href="https://developers.facebook.com/apps" target="_blank" rel="noreferrer" className="font-semibold text-[#1877f2] hover:underline">developers.facebook.com/apps</a>).</li>
                <li>
                  Dans « Permissions », ajoutez : <code className="rounded bg-white px-1.5 py-0.5 text-xs ring-1 ring-slate-200">pages_show_list</code>,{' '}
                  <code className="rounded bg-white px-1.5 py-0.5 text-xs ring-1 ring-slate-200">pages_read_engagement</code>,{' '}
                  <code className="rounded bg-white px-1.5 py-0.5 text-xs ring-1 ring-slate-200">pages_read_user_content</code>, puis cliquez « Generate Access Token ».
                </li>
                <li>Récupérez l’ID de la page via l’outil ou dans les « Paramètres » de votre page Facebook ( Infos de la page ).</li>
                <li>Collez l’ID de la page et le jeton ci-dessus, ajoutez l’App ID + App Secret, puis « Enregistrer &amp; synchroniser » : le jeton est converti automatiquement en jeton longue durée (~60 jours) et les publications s’affichent sur le site.</li>
                <li>
                  Pour la mise à jour <strong>instantanée</strong>, abonnez la page au webhook :{' '}
                  <a href="https://developers.facebook.com/apps" target="_blank" rel="noreferrer" className="font-semibold text-[#1877f2] hover:underline">App → Webhooks → Page</a>{' '}
                  avec l’URL <code className="rounded bg-white px-1.5 py-0.5 text-xs ring-1 ring-slate-200">https://votre-domaine/api/facebook/webhook</code>, champs « feed », verify token{' '}
                  <code className="rounded bg-white px-1.5 py-0.5 text-xs ring-1 ring-slate-200">luvhes-webhook-2026</code>.
                </li>
              </ol>
              <p className="mt-3 text-xs text-slate-500">
                Sans webhook, le site vérifie quand même Facebook automatiquement (au moins toutes
                les 10 minutes et à chaque visite), donc les nouvelles publications apparaissent
                toujours.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Sécurité */}
        <Card className="shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg text-[#14213d]">
              <KeyRound className="h-5 w-5" /> Sécurité
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="flex-1 space-y-1.5">
                <Label htmlFor="new-pwd">Nouveau mot de passe administrateur</Label>
                <Input
                  id="new-pwd"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Au moins 6 caractères"
                />
              </div>
              <Button onClick={onChangePassword} disabled={busy !== null || newPassword.length < 6} className="rounded-full bg-[#14213d] hover:bg-[#0e1830]">
                Mettre à jour
              </Button>
            </div>
            <Separator className="my-4" />
            <p className="text-xs text-slate-500">
              Bon à savoir : les jetons Facebook restent chiffrés en base de données locale du site
              et ne sont jamais affichés en clair. Pensez à renouveler le jeton tous les ~60 jours
              (ou à activer l’abonnement webhook).
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
