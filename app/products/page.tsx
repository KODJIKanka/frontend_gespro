"use client"

import { useState, useMemo } from "react"
import { useAuth } from "@/hooks/use-auth"
import { useProducts } from "@/hooks/use-products"
import { Navbar } from "@/components/layout/navbar"
import { ProductsHeader } from "@/components/products/products-header"
import { ProductsGrid } from "@/components/products/products-grid"
import { ProductFormDialog } from "@/components/products/product-form-dialog"
import { DeleteProductDialog } from "@/components/products/delete-product-dialog"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Alert, AlertDescription } from "@/components/ui/alert"
import type { Product, CreateProductData, UpdateProductData } from "@/lib/api"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function ProductsPage() {
  const { isAuthenticated, isLoading: authLoading } = useAuth()
  const { products, isLoading, error, createProduct, updateProduct, deleteProduct } = useProducts()
  const router = useRouter()

  const [searchQuery, setSearchQuery] = useState("")
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [productToDelete, setProductToDelete] = useState<Product | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, authLoading, router])

  const filteredProducts = useMemo(() => {
    if (!searchQuery) return products
    return products.filter(
      (product) =>
        product.intitule.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.seller.toLowerCase().includes(searchQuery.toLowerCase()),
    )
  }, [products, searchQuery])

  const handleAddProduct = () => {
    setSelectedProduct(null)
    setIsFormOpen(true)
  }

  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product)
    setIsFormOpen(true)
  }

  const handleDeleteProduct = (id: number) => {
    const product = products.find((p) => p.id === id)
    if (product) {
      setProductToDelete(product)
      setIsDeleteOpen(true)
    }
  }

  const handleFormSubmit = async (data: CreateProductData) => {
    setIsSubmitting(true)
    try {
      if (selectedProduct) {
        await updateProduct({ ...data, id: selectedProduct.id } as UpdateProductData)
      } else {
        await createProduct(data)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleConfirmDelete = async () => {
    if (!productToDelete) return

    setIsDeleting(true)
    try {
      await deleteProduct(productToDelete.id)
      setIsDeleteOpen(false)
      setProductToDelete(null)
    } finally {
      setIsDeleting(false)
    }
  }

  if (authLoading) {
    return <LoadingSpinner />
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          <ProductsHeader onAddProduct={handleAddProduct} searchQuery={searchQuery} onSearchChange={setSearchQuery} />

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {isLoading ? (
            <LoadingSpinner />
          ) : (
            <ProductsGrid products={filteredProducts} onEdit={handleEditProduct} onDelete={handleDeleteProduct} />
          )}
        </div>
      </main>

      <ProductFormDialog
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        product={selectedProduct}
        isLoading={isSubmitting}
      />

      <DeleteProductDialog
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        productName={productToDelete?.intitule || ""}
        isDeleting={isDeleting}
      />
    </div>
  )
}
