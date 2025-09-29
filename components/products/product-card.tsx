"use client"

import type { Product } from "@/lib/api"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2, User } from "lucide-react"
import Image from "next/image"

interface ProductCardProps {
  product: Product
  onEdit: (product: Product) => void
  onDelete: (id: number) => void
}

export function ProductCard({ product, onEdit, onDelete }: ProductCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-200 border-border bg-card">
      <CardContent className="p-0">
        <div className="relative aspect-square overflow-hidden rounded-t-lg">
          <Image
            src={product.image || "/placeholder.svg?height=300&width=300&query=product"}
            alt={product.intitule}
            fill
            className="object-cover transition-transform duration-200 group-hover:scale-105"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = "/diverse-products-still-life.png"
            }}
          />
        </div>
        <div className="p-4 space-y-3">
          <div className="space-y-2">
            <h3 className="font-semibold text-lg text-foreground line-clamp-1">{product.intitule}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
          </div>
          <div className="flex items-center space-x-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <Badge variant="secondary" className="text-xs">
              {product.seller}
            </Badge>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between">
        <Button variant="outline" size="sm" onClick={() => onEdit(product)} className="flex items-center space-x-1">
          <Edit className="h-4 w-4" />
          <span>Modifier</span>
        </Button>
        <Button
          variant="destructive"
          size="sm"
          onClick={() => onDelete(product.id)}
          className="flex items-center space-x-1"
        >
          <Trash2 className="h-4 w-4" />
          <span>Supprimer</span>
        </Button>
      </CardFooter>
    </Card>
  )
}
