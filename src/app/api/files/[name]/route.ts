import { NextRequest, NextResponse } from 'next/server'
import { stat, readFile } from 'fs/promises'
import path from 'path'

export const dynamic = 'force-dynamic'

const UPLOAD_DIR = path.join(process.cwd(), 'data', 'uploads')

const MIME: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.pdf': 'application/pdf',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.xls': 'application/vnd.ms-excel',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
}

// Sert un fichier téléversé (nom strictement validé : aucune traversée de
// chemin possible). Le dossier public reste réservé aux assets du site.
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params
  // Sécurité : nom alphanumérique + tirets + point + extension connue uniquement
  if (!/^[a-zA-Z0-9._-]+$/.test(name)) {
    return NextResponse.json({ ok: false, error: 'Nom de fichier invalide.' }, { status: 400 })
  }
  const ext = path.extname(name).toLowerCase()
  if (!MIME[ext]) {
    return NextResponse.json({ ok: false, error: 'Type non pris en charge.' }, { status: 400 })
  }

  const full = path.join(UPLOAD_DIR, name)
  if (!full.startsWith(UPLOAD_DIR)) {
    return NextResponse.json({ ok: false, error: 'Accès refusé.' }, { status: 403 })
  }

  try {
    const info = await stat(full)
    if (!info.isFile()) throw new Error('not a file')
    const data = await readFile(full)
    return new NextResponse(new Uint8Array(data), {
      headers: {
        'Content-Type': MIME[ext],
        'Content-Length': String(info.size),
        'Cache-Control': 'private, max-age=3600',
      },
    })
  } catch {
    return NextResponse.json({ ok: false, error: 'Fichier introuvable.' }, { status: 404 })
  }
}
