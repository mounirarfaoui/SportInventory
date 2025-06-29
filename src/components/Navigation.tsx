'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function Navigation() {
  const pathname = usePathname()
  const router = useRouter()
  const [user, setUser] = useState<{ name: string; email: string } | null>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const u = localStorage.getItem('currentUser')
      setUser(u ? JSON.parse(u) : null)
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('currentUser')
    setUser(null)
    router.push('/login')
  }

  const navItems = [
    { href: '/', label: 'Tableau de bord', icon: '📊' },
    { href: '/products', label: 'Liste des produits', icon: '📦' },
    { href: '/products/add', label: 'Ajouter un produit', icon: '➕' },
  ]

  return (
    <nav>
      <div className="container" style={{display: 'flex', alignItems: 'center'}}>
        <span className="nav-title">🏃‍♂️ Gestion de Stock Sport</span>
        <div style={{flex: 1}} />
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={pathname === item.href ? 'active' : ''}
            style={{marginRight: '1.5em', display: 'inline-flex', alignItems: 'center'}}
          >
            <span style={{marginRight: 6}}>{item.icon}</span>
            {item.label}
          </Link>
        ))}
        {user ? (
          <>
            <span style={{marginRight: 16, fontWeight: 500, color: '#2563eb'}}>
              👋 {user.name}
            </span>
            <button className="btn btn-secondary" onClick={handleLogout} style={{marginRight: 0}}>
              Déconnexion
            </button>
          </>
        ) : (
          <Link href="/login" className="btn btn-secondary" style={{marginRight: 0}}>
            Connexion
          </Link>
        )}
      </div>
    </nav>
  )
} 