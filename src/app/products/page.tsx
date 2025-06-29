'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Navigation from '@/components/Navigation'
import ProductList from '@/components/ProductList'
import ProductForm from '@/components/ProductForm'
import { Product, ProductFormData } from '@/types'
import productsData from '@/data/products.json'

export default function ProductsPage() {
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    // Charger les données depuis le fichier JSON
    setProducts(productsData as Product[])
  }, [])

  const handleEdit = (product: Product) => {
    setEditingProduct(product)
    setShowForm(true)
  }

  const handleDelete = (id: number) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      setProducts(prev => prev.filter(product => product.id !== id))
    }
  }

  const handleFormSubmit = (data: ProductFormData) => {
    if (editingProduct) {
      // Modifier un produit existant
      setProducts(prev => prev.map(product => 
        product.id === editingProduct.id 
          ? { ...product, ...data }
          : product
      ))
    } else {
      // Ajouter un nouveau produit
      const newProduct: Product = {
        id: Math.max(...products.map(p => p.id), 0) + 1,
        ...data
      }
      setProducts(prev => [...prev, newProduct])
    }
    
    setEditingProduct(null)
    setShowForm(false)
  }

  const handleFormCancel = () => {
    setEditingProduct(null)
    setShowForm(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                📦 Liste des Produits
              </h1>
              <p className="mt-2 text-gray-600">
                Gérez votre inventaire d'articles de sport
              </p>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="btn btn-primary"
            >
              ➕ Ajouter un Produit
            </button>
          </div>
        </div>

        {showForm ? (
          <ProductForm
            product={editingProduct || undefined}
            onSubmit={handleFormSubmit}
            onCancel={handleFormCancel}
          />
        ) : (
          <ProductList
            products={products}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </main>
    </div>
  )
} 