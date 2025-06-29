export interface Product {
  id: number;
  name: string;
  category: string;
  quantity: number;
  price: number;
  supplier: string;
  minStock: number;
}

export interface DashboardStats {
  totalProducts: number;
  totalQuantity: number;
  lowStockProducts: number;
}

export interface ProductFormData {
  name: string;
  category: string;
  quantity: number;
  price: number;
  supplier: string;
  minStock: number;
} 