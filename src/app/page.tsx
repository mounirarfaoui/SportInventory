'use client'

import { useState, useEffect } from 'react'
import Navigation from '@/components/Navigation'
import Dashboard from '@/components/Dashboard'
import { Product } from '@/types'
import productsData from '@/data/products.json'

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    // Charger les données depuis le fichier JSON
    setProducts(productsData as Product[])
  }, [])

  return (
    <div>
      <Navigation />
      <main className="container">
        <div style={{marginBottom: 32}}>
          <h1 style={{fontSize: '2.2em', fontWeight: 700, color: '#1a237e'}}>📊 Tableau de Bord</h1>
          <p style={{marginTop: 8, color: '#374151', fontSize: '1.1em'}}>
            Vue d'ensemble de votre inventaire d'articles de sport
          </p>
        </div>
        <Dashboard products={products} />
      </main>
    </div>
  )
} 