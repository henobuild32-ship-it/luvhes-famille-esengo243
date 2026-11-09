'use client'

import { useCallback, useEffect, useState } from 'react'
import Providers from '@/components/luvhes/providers'
import SiteHeader from '@/components/luvhes/site-header'
import Hero from '@/components/luvhes/hero'
import About from '@/components/luvhes/about'
import Programs from '@/components/luvhes/programs'
import FacebookFeed from '@/components/luvhes/facebook-feed'
import Gallery from '@/components/luvhes/gallery'
import Contact from '@/components/luvhes/contact'
import SiteFooter from '@/components/luvhes/site-footer'
import AdminPanel from '@/components/luvhes/admin'

export default function Home() {
  const [isAdmin, setIsAdmin] = useState(false)

  // Le panneau d'administration s'ouvre via l'ancre #admin
  useEffect(() => {
    const check = () => setIsAdmin(window.location.hash === '#admin')
    check()
    window.addEventListener('hashchange', check)
    return () => window.removeEventListener('hashchange', check)
  }, [])

  const backToSite = useCallback(() => {
    window.location.hash = ''
    setIsAdmin(false)
    window.scrollTo({ top: 0 })
  }, [])

  if (isAdmin) {
    return <AdminPanel onBack={backToSite} />
  }

  return (
    <Providers>
      <div className="flex min-h-screen flex-col bg-white">
        <SiteHeader />
        <main className="flex-1">
          <Hero />
          <About />
          <Programs />
          <FacebookFeed />
          <Gallery />
          <Contact />
        </main>
        <SiteFooter />
      </div>
    </Providers>
  )
}
