'use client'

import { useState } from 'react'
import { Product } from '@/types'

interface ProductListProps {
  products: Product[]
  onEdit: (product: Product) => void
  onDelete: (id: number) => void
}

export default function ProductList({ products, onEdit, onDelete }: ProductListProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  const categories = Array.from(new Set(products.map(product => product.category)))

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.supplier.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === '' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div>
      {/* Filtres */}
      <div className="card">
        <div style={{display: 'flex', gap: '2em', flexWrap: 'wrap'}}>
          <div style={{flex: 1, minWidth: 220}}>
            <label htmlFor="search">
              🔍 Rechercher
            </label>
            <input
              type="text"
              id="search"
              placeholder="Nom du produit ou fournisseur..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div style={{flex: 1, minWidth: 220}}>
            <label htmlFor="category">
              📂 Catégorie
            </label>
            <select
              id="category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="">Toutes les catégories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Tableau des produits */}
      <div className="card">
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16}}>
          <h3 style={{fontSize: '1.2em', fontWeight: 600}}>
            📦 Liste des Produits ({filteredProducts.length})
          </h3>
        </div>
        <div style={{overflowX: 'auto'}}>
          <table className="table">
            <thead>
              <tr>
                <th>Produit</th>
                <th>Catégorie</th>
                <th>Quantité</th>
                <th>Prix</th>
                <th>Fournisseur</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{textAlign: 'center', padding: '2em', color: '#888'}}>
                    Aucun produit trouvé
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => (
                  <tr key={product.id}>
                    <td style={{fontWeight: 500}}>{product.name}</td>
                    <td>{product.category}</td>
                    <td>
                      <span className={product.quantity <= product.minStock ? 'status-low' : 'status-ok'}>
                        {product.quantity}
                      </span>
                    </td>
                    <td style={{fontWeight: 500}}>{product.price.toFixed(2)} TND</td>
                    <td>{product.supplier}</td>
                    <td>
                      <button
                        onClick={() => onEdit(product)}
                        className="btn btn-secondary"
                        style={{marginRight: 8}}
                      >
                        ✏️ Modifier
                      </button>
                      <button
                        onClick={() => onDelete(product.id)}
                        className="btn btn-danger"
                      >
                        🗑️ Supprimer
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
} 