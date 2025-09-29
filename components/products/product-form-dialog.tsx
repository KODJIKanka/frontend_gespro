"use client"

import type React from "react"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { FormField } from "@/components/ui/form-field"
import { ProductValidator, type ValidationError } from "@/lib/validation"
import type { Product, CreateProductData } from "@/lib/api"

interface ProductFormDialogProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: CreateProductData) => Promise<void>
  product?: Product | null
  isLoading: boolean
}

export function ProductFormDialog({ isOpen, onClose, onSubmit, product, isLoading }: ProductFormDialogProps) {
  const [formData, setFormData] = useState<CreateProductData>({
    intitule: "",
    description: "",
    seller: "",
    image: "",
  })
  const [errors, setErrors] = useState<ValidationError[]>([])
  const [submitError, setSubmitError] = useState("")

  useEffect(() => {
    if (product) {
      setFormData({
        intitule: product.intitule,
        description: product.description,
        seller: product.seller,
        image: product.image,
      })
    } else {
      setFormData({
        intitule: "",
        description: "",
        seller: "",
        image: "",
      })
    }
    setErrors([])
    setSubmitError("")
  }, [product, isOpen])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    // Clear field-specific error when user starts typing
    if (errors.some((error) => error.field === name)) {
      setErrors((prev) => prev.filter((error) => error.field !== name))
    }
  }

  const getFieldError = (fieldName: string): string | undefined => {
    return errors.find((error) => error.field === fieldName)?.message
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError("")

    // Validate form data
    const validationErrors = ProductValidator.validateProduct(formData)
    if (validationErrors.length > 0) {
      setErrors(validationErrors)
      return
    }

    try {
      await onSubmit(formData)
      onClose()
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Une erreur est survenue")
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{product ? "Modifier le produit" : "Ajouter un produit"}</DialogTitle>
          <DialogDescription>
            {product ? "Modifiez les informations du produit." : "Ajoutez un nouveau produit à votre catalogue."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {submitError && (
            <Alert variant="destructive">
              <AlertDescription>{submitError}</AlertDescription>
            </Alert>
          )}

          <FormField
            label="Nom du produit"
            name="intitule"
            value={formData.intitule}
            onChange={handleChange}
            error={getFieldError("intitule")}
            placeholder="Ex: Haricot rouge"
            required
          />

          <FormField
            label="Description"
            name="description"
            type="textarea"
            value={formData.description}
            onChange={handleChange}
            error={getFieldError("description")}
            placeholder="Décrivez votre produit en détail..."
            rows={4}
            required
          />

          <FormField
            label="Vendeur"
            name="seller"
            value={formData.seller}
            onChange={handleChange}
            error={getFieldError("seller")}
            placeholder="Nom du vendeur"
            required
          />

          <FormField
            label="URL de l'image"
            name="image"
            type="url"
            value={formData.image}
            onChange={handleChange}
            error={getFieldError("image")}
            placeholder="https://exemple.com/image.jpg"
          />

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
              Annuler
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Enregistrement..." : product ? "Modifier" : "Ajouter"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
