import { NextRequest, NextResponse } from 'next/server'
import { getSettings, syncFacebook } from '@/lib/facebook'

export const dynamic = 'force-dynamic'

/**
 * Webhook Meta (Graph API) — notifications en temps réel.
 *
 * GET  : vérification de l'abonnement par Meta (hub.challenge).
 * POST : événement "feed" de la page → déclenche une synchronisation immédiate
 *        afin que toute nouvelle publication/photo/vidéo apparaisse sur le site.
 *
 * URL à renseigner dans l'application Meta :
 *   https://<votre-domaine>/api/facebook/webhook
 * Vérify Token : celui défini ci-dessous (ou la variable d'environnement FB_WEBHOOK_VERIFY_TOKEN).
 */
const WEBHOOK_VERIFY_TOKEN = process.env.FB_WEBHOOK_VERIFY_TOKEN || 'luvhes-webhook-2026'

export async function GET(req: NextRequest) {
  const mode = req.nextUrl.searchParams.get('hub.mode')
  const token = req.nextUrl.searchParams.get('hub.verify_token')
  const challenge = req.nextUrl.searchParams.get('hub.challenge')

  if (mode === 'subscribe' && token === WEBHOOK_VERIFY_TOKEN) {
    return new NextResponse(challenge || '', { status: 200 })
  }
  return new NextResponse('Forbidden', { status: 403 })
}

type WebhookChange = { field?: string; value?: Record<string, unknown> }
type WebhookEntry = { id?: string; changes?: WebhookChange[] }

export async function POST(req: NextRequest) {
  try {
    const payload = (await req.json()) as { object?: string; entry?: WebhookEntry[] }

    if (payload.object === 'page' && Array.isArray(payload.entry)) {
      const s = await getSettings()
      const concerned = payload.entry.some(
        (e) => !s.facebookPageId || !e.id || e.id === s.facebookPageId,
      )
      const feedEvent = payload.entry.some((e) =>
        (e.changes || []).some((c) => c.field === 'feed'),
      )
      if (concerned && feedEvent) {
        // Synchronisation immédiate : la publication Facebook apparaît sur le site en quelques secondes.
        await syncFacebook(true)
      }
    }
    // Meta exige toujours un 200 rapide, même en cas d'erreur interne.
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ ok: true })
  }
}
