import { randomUUID } from 'crypto'
import { NextRequest } from 'next/server'
import { fail, ok, requireAuth } from '@/lib/api-utils'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const IMAGE_LIMIT = 10 * 1024 * 1024
const VIDEO_LIMIT = 50 * 1024 * 1024
const GALLERY_TYPES: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'video/mp4': '.mp4',
  'video/webm': '.webm',
}

function storageConfig() {
  const baseUrl = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY
  const bucket = process.env.SUPABASE_STORAGE_BUCKET || 'depot-luvhes'
  if (!baseUrl || !key) return null
  return { baseUrl: baseUrl.replace(/\/$/, ''), key, bucket }
}

function encodedPath(value: string) {
  return value.split('/').map(encodeURIComponent).join('/')
}

export async function GET(req: NextRequest) {
  const auth = await requireAuth('gallery', req)
  if (!auth.ok) return auth.res
  const config = storageConfig()
  return ok({ supabaseStorage: Boolean(config), bucket: config?.bucket ?? null })
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth('gallery', req)
  if (!auth.ok) return auth.res

  const origin = req.headers.get('origin')
  if (!origin || new URL(origin).origin !== new URL(req.url).origin) {
    return fail('Requête refusée (origine invalide).', 403)
  }

  const config = storageConfig()
  if (!config) return fail('Supabase Storage n’est pas configuré dans les variables d’environnement.', 503)

  let body: { contentType?: unknown; size?: unknown }
  try {
    body = await req.json()
  } catch {
    return fail('Requête de téléversement invalide.')
  }

  const contentType = typeof body.contentType === 'string' ? body.contentType : ''
  const extension = GALLERY_TYPES[contentType]
  const size = Number(body.size)
  if (!extension) return fail('Format refusé. Utilisez une photo JPG, PNG, WebP, GIF, une vidéo MP4 ou WebM.')
  if (!Number.isFinite(size) || size <= 0) return fail('Le fichier est vide ou sa taille est invalide.')
  const limit = contentType.startsWith('video/') ? VIDEO_LIMIT : IMAGE_LIMIT
  if (size > limit) return fail(`Fichier trop volumineux. Limite : ${Math.round(limit / 1024 / 1024)} Mo.`, 413)

  const objectPath = `gallery/${new Date().getUTCFullYear()}/${randomUUID()}${extension}`
  const bucket = encodeURIComponent(config.bucket)
  const encodedObjectPath = encodedPath(objectPath)
  try {
    const response = await fetch(
      `${config.baseUrl}/storage/v1/object/upload/sign/${bucket}/${encodedObjectPath}`,
      {
        method: 'POST',
        headers: {
          apikey: config.key,
          ...(config.key.startsWith('sb_secret_') ? {} : { Authorization: `Bearer ${config.key}` }),
          'Content-Type': 'application/json',
          'x-upsert': 'false',
        },
        cache: 'no-store',
      },
    )
    const result = await response.json().catch(() => ({})) as { token?: string; message?: string }
    if (!response.ok || !result.token) {
      console.error('Supabase signed upload URL error:', response.status, result.message || 'unknown')
      return fail('Supabase n’a pas pu préparer le téléversement. Vérifiez le bucket et sa limite de taille.', 502)
    }

    const uploadUrl = `${config.baseUrl}/storage/v1/object/upload/sign/${bucket}/${encodedObjectPath}?token=${encodeURIComponent(result.token)}`
    const publicUrl = `${config.baseUrl}/storage/v1/object/public/${bucket}/${encodedObjectPath}`
    return ok({ upload: { path: objectPath, token: result.token, uploadUrl, publicUrl, contentType } }, 201)
  } catch {
    return fail('Connexion à Supabase Storage impossible.', 502)
  }
}
