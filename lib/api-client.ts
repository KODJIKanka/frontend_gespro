import { authService } from "./auth"

export interface ApiResponse<T> {
  data?: T
  error?: string
  status: number
}

export interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

class ApiClient {
  private baseURL: string
  private defaultHeaders: Record<string, string>

  constructor(baseURL = "http://localhost:8000") {
    this.baseURL = baseURL
    this.defaultHeaders = {
      "Content-Type": "application/json",
    }
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    const token = authService.getAccessToken()

    const config: RequestInit = {
      ...options,
      headers: {
        ...this.defaultHeaders,
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    }

    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, config)

      // Handle 401 Unauthorized - try to refresh token
      if (response.status === 401 && token) {
        try {
          await authService.refreshToken()
          const newToken = authService.getAccessToken()

          if (newToken) {
            const retryConfig = {
              ...config,
              headers: {
                ...config.headers,
                Authorization: `Bearer ${newToken}`,
              },
            }

            const retryResponse = await fetch(`${this.baseURL}${endpoint}`, retryConfig)
            const retryData = retryResponse.ok ? await retryResponse.json() : null

            return {
              data: retryData,
              status: retryResponse.status,
              error: !retryResponse.ok ? `HTTP ${retryResponse.status}` : undefined,
            }
          }
        } catch (refreshError) {
          // Refresh failed, redirect to login
          authService.logout()
          if (typeof window !== "undefined") {
            window.location.href = "/login"
          }
          return {
            status: 401,
            error: "Session expired",
          }
        }
      }

      let data: T | null = null

      // Only parse JSON if response has content
      if (response.status !== 204 && response.headers.get("content-length") !== "0") {
        try {
          data = await response.json()
        } catch (parseError) {
          console.warn("Failed to parse response as JSON:", parseError)
        }
      }

      return {
        data: data as T,
        status: response.status,
        error: !response.ok ? (data as any)?.detail || `HTTP ${response.status}` : undefined,
      }
    } catch (error) {
      console.error("API request failed:", error)
      return {
        status: 0,
        error: error instanceof Error ? error.message : "Network error",
      }
    }
  }

  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: "GET" })
  }

  async post<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "POST",
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  async put<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "PUT",
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  async patch<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "PATCH",
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: "DELETE" })
  }
}

export const apiClient = new ApiClient()
