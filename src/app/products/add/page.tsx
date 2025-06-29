'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Navigation from '@/components/Navigation'
import ProductForm from '@/components/ProductForm'
import { ProductFormData } from '@/types'

export default function AddProductPage() {
  const router = useRouter()
  const [products, setProducts] = useState<any[]>([])

  const handleFormSubmit = (data: ProductFormData) => {
    // Ici, vous pourriez sauvegarder dans une base de données
    // Pour l'instant, on simule l'ajout
    const newProduct = {
      id: Date.now(), // ID temporaire
      ...data
    }
    
    // Rediriger vers la liste des produits
    router.push('/products')
  }

  const handleFormCancel = () => {
    router.push('/products')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            ➕ Ajouter un Nouveau Produit
          </h1>
          <p className="mt-2 text-gray-600">
            Remplissez le formulaire ci-dessous pour ajouter un nouvel article à votre inventaire
          </p>
        </div>

        <ProductForm
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
        />
      </main>
    </div>
  )
} 