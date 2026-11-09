'use client'

import { useQuery } from '@tanstack/react-query'
import type { FbPost } from '@/lib/fb-types'

// Charge les publications Facebook synchronisées (rafrîchies automatiquement).
export function useFacebookPosts() {
  return useQuery<FbPost[]>({
    queryKey: ['facebook-posts'],
    queryFn: async () => {
      const res = await fetch('/api/posts', { cache: 'no-store' })
      const json = await res.json()
      if (!json.ok) throw new Error(json.error || 'Erreur de chargement')
      return json.posts as FbPost[]
    },
    refetchInterval: 60_000, // se met à jour automatiquement chaque minute
    refetchOnWindowFocus: true,
    staleTime: 30_000,
  })
}
