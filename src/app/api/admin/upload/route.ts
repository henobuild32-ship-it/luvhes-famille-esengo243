import { NextRequest } from 'next/server'
import crypto from 'crypto'
import { mkdir, writeFile } from 'fs/promises'
import path from 'path'
import { fail, ok, requireAuth } from '@/lib/api-utils'

export const dynamic = 'force-dynamic'

const UPLOAD_DIR = path.join(process.cwd(), 'data', 'uploads')

const IMAGE_TYPES: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
}
const DOC_TYPES: Record<string, string> = {
  'application/pdf': '.pdf',
  'application/msword': '.doc',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx',
  'application/vnd.ms-excel': '.xls',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': '.xlsx',
}

// Téléversement de fichiers (admin) : validation stricte du type et de la
// taille, nom aléatoire, stockage hors du dossier public.
export async function POST(req: NextRequest) {
  const auth = await requireAuth(undefined, req)
  if (!auth.ok) return auth.res

  try {
    const form = await req.formData()
    const file = form.get('file')
    if (!(file instanceof File) || file.size === 0) {
      return fail('Aucun fichier reçu.')
    }

    const ext = IMAGE_TYPES[file.type] || DOC_TYPES[file.type]
    if (!ext) {
      return fail('Type de fichier non autorisé (images : JPG/PNG/WebP/GIF — documents : PDF/Word/Excel).')
    }
    const isImage = Boolean(IMAGE_TYPES[file.type])
    const maxSize = isImage ? 5 * 1024 * 1024 : 10 * 1024 * 1024
    if (file.size > maxSize) {
      return fail(`Fichier trop lourd (${isImage ? '5' : '10'} Mo maximum).`)
    }

    await mkdir(UPLOAD_DIR, { recursive: true })
    const name = `${crypto.randomUUID()}${ext}`
    await writeFile(path.join(UPLOAD_DIR, name), Buffer.from(await file.arrayBuffer()))

    return ok({
      file: {
        url: `/api/files/${name}`,
        name: file.name,
        size: file.size,
        type: file.type,
      },
    })
  } catch {
    return fail('Téléversement impossible. Réessayez.', 500)
  }
}
