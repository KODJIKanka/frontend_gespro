"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search } from "lucide-react"

interface ProductsHeaderProps {
  onAddProduct: () => void
  searchQuery: string
  onSearchChange: (query: string) => void
}

export function ProductsHeader({ onAddProduct, searchQuery, onSearchChange }: ProductsHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Produits</h1>
        <p className="text-muted-foreground mt-1">Gérez votre catalogue de produits</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher des produits..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 w-full sm:w-64 bg-input border-border"
          />
        </div>
        <Button onClick={onAddProduct} className="flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Ajouter un produit</span>
        </Button>
      </div>
    </div>
  )
}
