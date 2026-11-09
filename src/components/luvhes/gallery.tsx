'use client'

import { useMemo, useState } from 'react'
import {
  Facebook,
  RefreshCw,
  ImageIcon,
  Video,
  Play,
  Settings2,
  X,
  ExternalLink,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { SITE, formatDate } from '@/lib/site'
import { parseMediaUrls, type GalleryItem } from '@/lib/fb-types'
import { useFacebookPosts } from './use-posts'

export default function Gallery() {
  const { data: posts, isLoading, isError, refetch, isFetching } = useFacebookPosts()
  const [selected, setSelected] = useState<GalleryItem | null>(null)

  // Aplatie les publications en une galerie de médias (photos + vidéos)
  const items: GalleryItem[] = useMemo(() => {
    if (!posts) return []
    const out: GalleryItem[] = []
    for (const post of posts) {
      const urls = parseMediaUrls(post)
      for (const url of urls) {
        out.push({
          key: `${post.id}-${out.length}`,
          url,
          videoUrl: post.mediaType === 'video' ? post.videoUrl : null,
          postId: post.id,
          message: post.message,
          permalink: post.permalink,
          createdAt: post.createdAt,
        })
      }
      // Vidéo sans miniature : on propose quand même un élément
      if (urls.length === 0 && post.mediaType === 'video' && post.videoUrl) {
        out.push({
          key: `${post.id}-v`,
          url: '',
          videoUrl: post.videoUrl,
          postId: post.id,
          message: post.message,
          permalink: post.permalink,
          createdAt: post.createdAt,
        })
      }
    }
    return out
  }, [posts])

  return (
    <section id="galerie" className="bg-slate-50 py-20 sm:py-24" aria-label="Galerie">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <Badge className="rounded-full bg-red-50 text-[#c8102e] ring-1 ring-red-100 hover:bg-red-50 px-4 py-1.5 text-sm">
            Photos & vidéos
          </Badge>
          <h2 className="mt-4 text-3xl sm:text-4xl font-black text-[#14213d]">
            Notre galerie
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600">
            Toutes les photos et vidéos publiées sur la page Facebook de l’ONGD s’ajoutent
            ici automatiquement.
          </p>
        </div>

        <div className="mt-8 flex justify-center">
          <Button
            variant="outline"
            onClick={() => refetch()}
            disabled={isFetching}
            className="rounded-full border-slate-200 text-slate-600"
          >
            <RefreshCw className={`mr-2 h-4 w-4 ${isFetching ? 'animate-spin' : ''}`} />
            Actualiser la galerie
          </Button>
        </div>

        {isLoading && (
          <div className="mt-10 columns-2 md:columns-3 lg:columns-4 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="mb-4 w-full rounded-xl" style={{ height: 160 + (i % 3) * 60 }} />
            ))}
          </div>
        )}

        {isError && (
          <div className="mt-10 rounded-2xl bg-red-50 ring-1 ring-red-100 p-8 text-center">
            <p className="font-bold text-[#c8102e]">Impossible de charger la galerie.</p>
            <Button onClick={() => refetch()} className="mt-4 rounded-full bg-[#c8102e] hover:bg-[#a50d26]">
              Réessayer
            </Button>
          </div>
        )}

        {Array.isArray(posts) && posts.length === 0 && (
          <div className="mt-10 mx-auto max-w-2xl rounded-3xl border-2 border-dashed border-red-200 bg-red-50/40 p-8 sm:p-10 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#c8102e]/10">
              <ImageIcon className="h-8 w-8 text-[#c8102e]" />
            </div>
            <h3 className="mt-4 text-xl font-extrabold text-[#14213d]">
              La galerie se remplira dès la connexion de la page Facebook
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Connectez la page Facebook dans l’espace Administration : chaque photo et vidéo
              publiée sur la page s’ajoutera ici automatiquement, avec rafraîchissement en
              temps réel.
            </p>
            <a href="#admin">
              <Button className="mt-6 rounded-full bg-[#1877f2] hover:bg-[#0f63c4] text-white">
                <Settings2 className="mr-2 h-4 w-4" />
                Connecter la page Facebook
              </Button>
            </a>
          </div>
        )}

        {items.length > 0 && (
          <div className="mt-10 columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:_balance]">
            {items.slice(0, 60).map((item) => (
              <button
                key={item.key}
                onClick={() => setSelected(item)}
                className="group relative mb-4 block w-full overflow-hidden rounded-xl bg-slate-200 shadow-sm hover:shadow-lg transition-all break-inside-avoid"
                aria-label="Agrandir le média"
              >
                {item.url ? (
                  <img
                    src={item.url}
                    alt={item.message?.slice(0, 90) || 'Photo de l’ONGD LUVHES FAMILLE ESENGO'}
                    className="w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      const el = e.currentTarget as HTMLImageElement
                      el.style.display = 'none'
                    }}
                  />
                ) : (
                  <span className="flex aspect-video items-center justify-center bg-gradient-to-br from-[#14213d] to-[#1e4fa3]">
                    <Play className="h-10 w-10 text-white" />
                  </span>
                )}
                {item.videoUrl && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 shadow">
                      <Play className="h-5 w-5 text-[#14213d] ml-0.5" />
                    </span>
                  </span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Visionneuse */}
      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden bg-black/95 border-none">
          {selected && (
            <div>
              <DialogTitle className="sr-only">Média de la galerie</DialogTitle>
              {selected.videoUrl ? (
                <video
                  src={selected.videoUrl}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[75vh] w-full bg-black"
                />
              ) : selected.url ? (
                <img
                  src={selected.url}
                  alt={selected.message?.slice(0, 90) || 'Photo de l’ONGD LUVHES'}
                  className="max-h-[75vh] w-full object-contain bg-black"
                  onError={(e) => {
                    ;(e.currentTarget as HTMLImageElement).style.display = 'none'
                  }}
                />
              ) : (
                <div className="flex h-64 items-center justify-center text-white/70">
                  <Video className="h-12 w-12" />
                </div>
              )}
              <div className="bg-white p-4">
                {selected.message && (
                  <p className="max-h-24 overflow-y-auto whitespace-pre-line text-sm text-slate-700">
                    {selected.message}
                  </p>
                )}
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-slate-500">
                    Publié le {formatDate(selected.createdAt)}
                  </span>
                  {selected.permalink && (
                    <a
                      href={selected.permalink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1877f2] hover:underline"
                    >
                      <Facebook className="h-4 w-4" /> Voir sur Facebook
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
