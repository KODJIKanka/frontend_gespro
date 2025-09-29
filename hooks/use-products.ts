"use client"

import { useState, useEffect, useCallback } from "react"
import {
  apiService,
  type Product,
  type CreateProductData,
  type UpdateProductData,
  type ProductFilters,
} from "@/lib/api"

export function useProducts(filters?: ProductFilters) {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchProducts = useCallback(
    async (currentFilters?: ProductFilters) => {
      try {
        setIsLoading(true)
        setError(null)
        const data = await apiService.getProducts(currentFilters || filters)
        setProducts(data)
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to fetch products"
        setError(errorMessage)
        console.error("Error fetching products:", err)
      } finally {
        setIsLoading(false)
      }
    },
    [filters],
  )

  const createProduct = async (productData: CreateProductData): Promise<Product> => {
    try {
      const newProduct = await apiService.createProduct(productData)
      setProducts((prev) => [newProduct, ...prev])
      return newProduct
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to create product"
      setError(errorMessage)
      throw new Error(errorMessage)
    }
  }

  const updateProduct = async (productData: UpdateProductData): Promise<Product> => {
    try {
      const updatedProduct = await apiService.updateProduct(productData)
      setProducts((prev) => prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p)))
      return updatedProduct
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to update product"
      setError(errorMessage)
      throw new Error(errorMessage)
    }
  }

  const deleteProduct = async (id: number): Promise<void> => {
    try {
      await apiService.deleteProduct(id)
      setProducts((prev) => prev.filter((p) => p.id !== id))
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to delete product"
      setError(errorMessage)
      throw new Error(errorMessage)
    }
  }

  const refreshProducts = useCallback(() => {
    fetchProducts()
  }, [fetchProducts])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  return {
    products,
    isLoading,
    error,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    refreshProducts,
  }
}
