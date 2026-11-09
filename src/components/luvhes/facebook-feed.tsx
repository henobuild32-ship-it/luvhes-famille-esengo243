'use client'

import {
  Facebook,
  RefreshCw,
  ExternalLink,
  ImageIcon,
  Video,
  Newspaper,
  Settings2,
  Clock,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { SITE, formatDate } from '@/lib/site'
import { parseMediaUrls, type FbPost } from '@/lib/fb-types'
import { useFacebookPosts } from './use-posts'

function FbCard({ post }: { post: FbPost }) {
  const urls = parseMediaUrls(post)
  const cover = urls[0] || post.thumbnail
  const more = Math.max(0, urls.length - 1)
  const excerpt =
    post.message && post.message.length > 180
      ? post.message.slice(0, 180) + '…'
      : post.message

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 hover:shadow-lg transition-shadow">
      <a
        href={post.permalink || SITE.facebook}
        target="_blank"
        rel="noreferrer"
        className="relative block aspect-[4/3] bg-slate-100 overflow-hidden"
      >
        {cover ? (
          <>
            <img
              src={cover}
              alt={post.message?.slice(0, 80) || 'Publication Facebook de l’ONGD LUVHES'}
              className="h-full w-full object-cover"
              loading="lazy"
              onError={(e) => {
                ;(e.currentTarget as HTMLImageElement).style.display = 'none'
              }}
            />
            {post.mediaType === 'video' && (
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/55 backdrop-blur">
                  <Video className="h-6 w-6 text-white" />
                </span>
              </span>
            )}
            {more > 0 && (
              <span className="absolute bottom-2 right-2 rounded-full bg-black/60 px-2.5 py-1 text-xs font-bold text-white">
                +{more} photo{more > 1 ? 's' : ''}
              </span>
            )}
          </>
        ) : (
          <span className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#14213d] to-[#1e4fa3] text-white/90">
            <Newspaper className="h-8 w-8" />
            <span className="text-xs font-semibold">Publication</span>
          </span>
        )}
      </a>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Facebook className="h-3.5 w-3.5 text-[#1877f2]" />
          <Clock className="h-3 w-3" />
          <time dateTime={post.createdAt}>{formatDate(post.createdAt)}</time>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-700 whitespace-pre-line">
          {excerpt || 'Nouvelle publication de la page Facebook.'}
        </p>
        <a
          href={post.permalink || SITE.facebook}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-[#1877f2] hover:underline"
        >
          Voir sur Facebook <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  )
}

export default function FacebookFeed() {
  const { data: posts, isLoading, isError, refetch, isFetching } = useFacebookPosts()

  return (
    <section id="actualites" className="bg-white py-20 sm:py-24" aria-label="Actualités Facebook">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <Badge className="rounded-full bg-blue-50 text-[#1877f2] ring-1 ring-blue-100 hover:bg-blue-50 px-4 py-1.5 text-sm">
            <Facebook className="mr-1.5 h-3.5 w-3.5" />
            En direct de notre page Facebook
          </Badge>
          <h2 className="mt-4 text-3xl sm:text-4xl font-black text-[#14213d]">
            Nos actualités
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600">
            Chaque publication, photo ou vidéo ajoutée sur notre page Facebook apparaît
            automatiquement ici, sans intervention.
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
            Actualiser
          </Button>
        </div>

        {/* Chargement */}
        {isLoading && (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="rounded-2xl bg-white p-0 ring-1 ring-slate-100 overflow-hidden">
                <Skeleton className="aspect-[4/3] w-full" />
                <div className="p-4 space-y-2">
                  <Skeleton className="h-4 w-1/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Erreur */}
        {isError && (
          <div className="mt-10 rounded-2xl bg-red-50 ring-1 ring-red-100 p-8 text-center">
            <p className="font-bold text-[#c8102e]">Impossible de charger les publications.</p>
            <Button onClick={() => refetch()} className="mt-4 rounded-full bg-[#c8102e] hover:bg-[#a50d26]">
              Réessayer
            </Button>
          </div>
        )}

        {/* Vide : page Facebook non connectée */}
        {Array.isArray(posts) && posts.length === 0 && (
          <div className="mt-10 mx-auto max-w-2xl rounded-3xl border-2 border-dashed border-blue-200 bg-blue-50/50 p-8 sm:p-10 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#1877f2]/10">
              <ImageIcon className="h-8 w-8 text-[#1877f2]" />
            </div>
            <h3 className="mt-4 text-xl font-extrabold text-[#14213d]">
              Connectez la page Facebook pour afficher les publications
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Dès que la page est connectée (identifiant + jeton d’accès via l’espace
              Administration), toutes les publications, photos et vidéos de Facebook
              s’affichent ici <strong>automatiquement</strong> — y compris les nouvelles
              publications ajoutées après la connexion.
            </p>
            <a href="#admin">
              <Button className="mt-6 rounded-full bg-[#1877f2] hover:bg-[#0f63c4] text-white">
                <Settings2 className="mr-2 h-4 w-4" />
                Ouvrir l’Administration du site
              </Button>
            </a>
          </div>
        )}

        {/* Publications */}
        {Array.isArray(posts) && posts.length > 0 && (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 6).map((p) => (
              <FbCard key={p.id} post={p} />
            ))}
          </div>
        )}

        {Array.isArray(posts) && posts.length > 6 && (
          <div className="mt-8 text-center">
            <a href="#galerie">
              <Button variant="outline" className="rounded-full border-[#14213d]/20 text-[#14213d]">
                Voir toute la galerie
              </Button>
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
