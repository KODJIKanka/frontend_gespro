import { apiClient, type PaginatedResponse } from "./api-client"

export interface Product {
  id: number
  intitule: string
  description: string
  seller: string
  image: string
}

export interface CreateProductData {
  intitule: string
  description: string
  seller: string
  image: string
}

export interface UpdateProductData extends CreateProductData {
  id: number
}

export interface ProductFilters {
  search?: string
  seller?: string
  page?: number
  page_size?: number
}

class ApiService {
  // Products API
  async getProducts(filters?: ProductFilters): Promise<Product[]> {
    const params = new URLSearchParams()

    if (filters?.search) params.append("search", filters.search)
    if (filters?.seller) params.append("seller", filters.seller)
    if (filters?.page) params.append("page", filters.page.toString())
    if (filters?.page_size) params.append("page_size", filters.page_size.toString())

    const queryString = params.toString()
    const endpoint = `/api/products/${queryString ? `?${queryString}` : ""}`

    const response = await apiClient.get<Product[] | PaginatedResponse<Product>>(endpoint)

    if (response.error) {
      throw new Error(response.error)
    }

    // Handle both paginated and non-paginated responses
    if (response.data && Array.isArray(response.data)) {
      return response.data
    } else if (response.data && "results" in response.data) {
      return response.data.results
    }

    return []
  }

  async getProduct(id: number): Promise<Product> {
    const response = await apiClient.get<Product>(`/api/products/${id}/`)

    if (response.error) {
      throw new Error(response.error)
    }

    if (!response.data) {
      throw new Error("Product not found")
    }

    return response.data
  }

  async createProduct(data: CreateProductData): Promise<Product> {
    const response = await apiClient.post<Product>("/api/products/", data)

    if (response.error) {
      throw new Error(response.error)
    }

    if (!response.data) {
      throw new Error("Failed to create product")
    }

    return response.data
  }

  async updateProduct(data: UpdateProductData): Promise<Product> {
    const { id, ...updateData } = data
    const response = await apiClient.put<Product>(`/api/products/${id}/`, updateData)

    if (response.error) {
      throw new Error(response.error)
    }

    if (!response.data) {
      throw new Error("Failed to update product")
    }

    return response.data
  }

  async deleteProduct(id: number): Promise<void> {
    const response = await apiClient.delete(`/api/products/${id}/`)

    if (response.error) {
      throw new Error(response.error)
    }
  }

  // Health check
  // async healthCheck(): Promise<boolean> {
  //   try {
  //     const response = await apiClient.get("/api/health/")
  //     return response.status === 200
  //   } catch {
  //     return false
  //   }
  // }
}

export const apiService = new ApiService()
