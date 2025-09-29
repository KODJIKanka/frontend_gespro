export interface ValidationError {
  field: string
  message: string
}

export class ProductValidator {
  static validateProduct(data: {
    intitule: string
    description: string
    seller: string
    image?: string
  }): ValidationError[] {
    const errors: ValidationError[] = []

    // Validate intitule
    if (!data.intitule?.trim()) {
      errors.push({ field: "intitule", message: "Le nom du produit est requis" })
    } else if (data.intitule.trim().length < 2) {
      errors.push({ field: "intitule", message: "Le nom du produit doit contenir au moins 2 caractères" })
    } else if (data.intitule.trim().length > 100) {
      errors.push({ field: "intitule", message: "Le nom du produit ne peut pas dépasser 100 caractères" })
    }

    // Validate description
    if (!data.description?.trim()) {
      errors.push({ field: "description", message: "La description est requise" })
    } else if (data.description.trim().length < 10) {
      errors.push({ field: "description", message: "La description doit contenir au moins 10 caractères" })
    } else if (data.description.trim().length > 500) {
      errors.push({ field: "description", message: "La description ne peut pas dépasser 500 caractères" })
    }

    // Validate seller
    if (!data.seller?.trim()) {
      errors.push({ field: "seller", message: "Le nom du vendeur est requis" })
    } else if (data.seller.trim().length < 2) {
      errors.push({ field: "seller", message: "Le nom du vendeur doit contenir au moins 2 caractères" })
    } else if (data.seller.trim().length > 50) {
      errors.push({ field: "seller", message: "Le nom du vendeur ne peut pas dépasser 50 caractères" })
    }

    // Validate image URL (optional)
    if (data.image && data.image.trim()) {
      try {
        new URL(data.image)
      } catch {
        errors.push({ field: "image", message: "L'URL de l'image n'est pas valide" })
      }
    }

    return errors
  }

  static validateAuth(data: { username: string; password: string; email?: string; password2?: string }) {
    const errors: ValidationError[] = []

    // Validate username
    if (!data.username?.trim()) {
      errors.push({ field: "username", message: "Le nom d'utilisateur est requis" })
    } else if (data.username.trim().length < 3) {
      errors.push({ field: "username", message: "Le nom d'utilisateur doit contenir au moins 3 caractères" })
    }

    // Validate password
    if (!data.password) {
      errors.push({ field: "password", message: "Le mot de passe est requis" })
    } else if (data.password.length < 6) {
      errors.push({ field: "password", message: "Le mot de passe doit contenir au moins 6 caractères" })
    }

    // Validate email (for registration)
    if (data.email !== undefined) {
      if (!data.email?.trim()) {
        errors.push({ field: "email", message: "L'email est requis" })
      } else {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(data.email)) {
          errors.push({ field: "email", message: "L'email n'est pas valide" })
        }
      }
    }

    // Validate password confirmation (for registration)
    if (data.password2 !== undefined) {
      if (data.password !== data.password2) {
        errors.push({ field: "password2", message: "Les mots de passe ne correspondent pas" })
      }
    }

    return errors
  }
}
