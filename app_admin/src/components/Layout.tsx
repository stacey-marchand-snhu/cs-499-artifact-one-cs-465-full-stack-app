/**
 * File: Layout.tsx
 * Author: Stacey Marchand
 * Class: SNHU CS-499 Capstone
 * Purpose: Root layout shell that renders the sticky Navbar at the top, an animated
 *          content outlet in the middle, and a scroll-aware sticky footer at the bottom.
 */

import React, { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import PageTransition from './PageTransition'

const Layout: React.FC = () => {
  const location = useLocation()
  const [showFooterShadow, setShowFooterShadow] = useState(false)

  // Show a heavier shadow above the sticky footer while the user can still scroll
  // and drop it when they reach the bottom so the shadow doesn't obscure content.
  useEffect(() => {
    const onScroll = () => {
      // A tolerance of 8px prevents the shadow from flickering on subpixel scroll positions.
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 8
      setShowFooterShadow(!atBottom)
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    // Fire immediately to set the correct initial state before the first scroll.
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Full-page flex column
  return (
    <div className="min-h-screen bg-surface-900 flex flex-col font-sans">
      {/* Sticky top navigation bar */}
      <Navbar />

      {/* Primary content area */}
      <main className="flex-1 flex flex-col pb-14">
        {/* Animates the page in on route change */}
        <PageTransition locationKey={location.pathname}>
          {/* Renders whichever child route is currently active */}
          <Outlet />
        </PageTransition>
      </main>

      {/* Sticky footer */}
      <footer
        className={`sticky bottom-0 z-40 bg-surface-800 border-t border-surface-500 text-slate-500 text-center py-4 text-sm transition-shadow duration-300 ${
          showFooterShadow
            ? 'shadow-[0_-12px_40px_rgba(0,0,0,0.75)]'
            : 'shadow-[0_-4px_16px_rgba(0,0,0,0.35)]'
        }`}
      >
        &copy; {new Date().getFullYear()} Travlr Getaways - Re-imagined by Stacey Marchand for SNHU
        CS-499
      </footer>
    </div>
  )
}

export default Layout
