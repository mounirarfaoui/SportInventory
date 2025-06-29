'use client'

import { useState, useEffect } from 'react'
import { Product, ProductFormData } from '@/types'

interface ProductFormProps {
  product?: Product
  onSubmit: (data: ProductFormData) => void
  onCancel: () => void
}

const categories = [
  'Musculation',
  'Cardio',
  'Yoga',
  'Football',
  'Tennis',
  'Boxe',
  'Natation',
  'Course à pied',
  'Vélo',
  'Autre'
]

// Type pour les messages d'erreur du formulaire
type FormErrors = {
  name?: string;
  category?: string;
  quantity?: string;
  price?: string;
  supplier?: string;
  minStock?: string;
};

export default function ProductForm({ product, onSubmit, onCancel }: ProductFormProps) {
  const [formData, setFormData] = useState<ProductFormData>({
    name: '',
    category: '',
    quantity: 0,
    price: 0,
    supplier: '',
    minStock: 0
  })

  const [errors, setErrors] = useState<FormErrors>({})

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        category: product.category,
        quantity: product.quantity,
        price: product.price,
        supplier: product.supplier,
        minStock: product.minStock
      })
    }
  }, [product])

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Le nom du produit est requis'
    }

    if (!formData.category) {
      newErrors.category = 'La catégorie est requise'
    }

    if (formData.quantity < 0) {
      newErrors.quantity = 'La quantité doit être positive'
    }

    if (formData.price < 0) {
      newErrors.price = 'Le prix doit être positif'
    }

    if (!formData.supplier.trim()) {
      newErrors.supplier = 'Le fournisseur est requis'
    }

    if (formData.minStock < 0) {
      newErrors.minStock = 'Le stock minimum doit être positif'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      onSubmit(formData)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    
    if (name === 'quantity' || name === 'price' || name === 'minStock') {
      setFormData(prev => ({
        ...prev,
        [name]: Number(value) || 0
      } as ProductFormData))
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      } as ProductFormData))
    }
    
    // Clear error when user starts typing
    if (errors[name as keyof ProductFormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  return (
    <div className="card" style={{maxWidth: 600, margin: '2em auto'}}>
      <h2 style={{fontSize: '1.3em', fontWeight: 700, marginBottom: 24}}>
        {product ? '✏️ Modifier le Produit' : '➕ Ajouter un Nouveau Produit'}
      </h2>

      <form onSubmit={handleSubmit}>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 24}}>
          {/* Nom du produit */}
          <div style={{flex: '1 1 100%'}}>
            <label htmlFor="name">📝 Nom du Produit *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Ex: Haltères 5kg"
              style={errors.name ? {borderColor: '#ef4444'} : {}}
            />
            {errors.name && (
              <div style={{color: '#ef4444', fontSize: '0.95em'}}>{errors.name}</div>
            )}
          </div>

          {/* Catégorie */}
          <div style={{flex: 1}}>
            <label htmlFor="category">📂 Catégorie *</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              style={errors.category ? {borderColor: '#ef4444'} : {}}
            >
              <option value="">Sélectionner une catégorie</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            {errors.category && (
              <div style={{color: '#ef4444', fontSize: '0.95em'}}>{errors.category}</div>
            )}
          </div>

          {/* Fournisseur */}
          <div style={{flex: 1}}>
            <label htmlFor="supplier">🏢 Fournisseur *</label>
            <input
              type="text"
              id="supplier"
              name="supplier"
              value={formData.supplier}
              onChange={handleChange}
              placeholder="Ex: SportPro"
              style={errors.supplier ? {borderColor: '#ef4444'} : {}}
            />
            {errors.supplier && (
              <div style={{color: '#ef4444', fontSize: '0.95em'}}>{errors.supplier}</div>
            )}
          </div>

          {/* Quantité */}
          <div style={{flex: 1}}>
            <label htmlFor="quantity">📦 Quantité en Stock</label>
            <input
              type="number"
              id="quantity"
              name="quantity"
              min={0}
              value={formData.quantity !== undefined ? formData.quantity.toString() : "" as any}
              onChange={handleChange}
              style={errors.quantity ? {borderColor: '#ef4444'} : {}}
            />
            {errors.quantity && (
              <div style={{color: '#ef4444', fontSize: '0.95em'}}>{errors.quantity}</div>
            )}
          </div>

          {/* Prix */}
          <div style={{flex: 1}}>
            <label htmlFor="price">💰 Prix (TND)</label>
            <input
              type="number"
              id="price"
              name="price"
              min={0}
              step={0.01}
              value={formData.price !== undefined ? formData.price.toString() : "" as any}
              onChange={handleChange}
              style={errors.price ? {borderColor: '#ef4444'} : {}}
            />
            {errors.price && (
              <div style={{color: '#ef4444', fontSize: '0.95em'}}>{errors.price}</div>
            )}
          </div>

          {/* Stock minimum */}
          <div style={{flex: 1}}>
            <label htmlFor="minStock">⚠️ Stock Minimum</label>
            <input
              type="number"
              id="minStock"
              name="minStock"
              min={0}
              value={formData.minStock !== undefined ? formData.minStock.toString() : "" as any}
              onChange={handleChange}
              style={errors.minStock ? {borderColor: '#ef4444'} : {}}
            />
            {errors.minStock && (
              <div style={{color: '#ef4444', fontSize: '0.95em'}}>{errors.minStock}</div>
            )}
          </div>
        </div>

        {/* Boutons */}
        <div style={{display: 'flex', justifyContent: 'flex-end', gap: 16, borderTop: '1px solid #e5e7eb', paddingTop: 24, marginTop: 24}}>
          <button
            type="button"
            onClick={onCancel}
            className="btn btn-secondary"
          >
            ❌ Annuler
          </button>
          <button
            type="submit"
            className="btn"
          >
            {product ? '💾 Enregistrer' : '➕ Ajouter'}
          </button>
        </div>
      </form>
    </div>
  )
} 