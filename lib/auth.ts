interface LoginCredentials {
  username: string
  password: string
}

interface RegisterCredentials {
  username: string
  email: string
  password: string
  password2: string
}

interface AuthTokens {
  access: string
  refresh: string
}

interface User {
  id: number
  username: string
  email: string
}

const API_BASE_URL = "http://localhost:8000"

export class AuthService {
  private static instance: AuthService

  static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService()
    }
    return AuthService.instance
  }

  async login(credentials: LoginCredentials): Promise<AuthTokens> {
    const response = await fetch(`${API_BASE_URL}/api/auth/token/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.detail || "Login failed")
    }

    const tokens = await response.json()
    this.setTokens(tokens)
    return tokens
  }

  async register(credentials: RegisterCredentials): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/register/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.detail || "Registration failed")
    }
  }

  async refreshToken(): Promise<AuthTokens> {
    const refreshToken = this.getRefreshToken()
    if (!refreshToken) {
      throw new Error("No refresh token available")
    }

    const response = await fetch(`${API_BASE_URL}/api/auth/token/refresh/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ refresh: refreshToken }),
    })

    if (!response.ok) {
      this.logout()
      throw new Error("Token refresh failed")
    }

    const tokens = await response.json()
    this.setTokens(tokens)
    return tokens
  }

  setTokens(tokens: AuthTokens): void {
    localStorage.setItem("access_token", tokens.access)
    localStorage.setItem("refresh_token", tokens.refresh)
  }

  getAccessToken(): string | null {
    return localStorage.getItem("access_token")
  }

  getRefreshToken(): string | null {
    return localStorage.getItem("refresh_token")
  }

  logout(): void {
    localStorage.removeItem("access_token")
    localStorage.removeItem("refresh_token")
  }

  isAuthenticated(): boolean {
    return !!this.getAccessToken()
  }

  private decodeToken(token: string): User | null {
    try {
      // JWT format: header.payload.signature
      const payload = token.split(".")[1]
      if (!payload) return null

      // Decode base64url
      const decoded = JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/")))

      // Extract user info from token payload
      return {
        id: decoded.user_id || decoded.id,
        username: decoded.username || decoded.user || "",
        email: decoded.email || "",
      }
    } catch (error) {
      console.error("[Auth] Failed to decode token:", error)
      return null
    }
  }

  async getAuthenticatedUser(): Promise<User | null> {
    const token = this.getAccessToken()
    if (!token) return null

    try {
      const user = this.decodeToken(token)

      if (!user) {
        // Token invalide, essayer de rafraîchir
        await this.refreshToken()
        const newToken = this.getAccessToken()
        return newToken ? this.decodeToken(newToken) : null
      }

      return user
    } catch (error) {
      console.error("[Auth] Error getting user:", error)
      return null
    }
  }
}

export const authService = AuthService.getInstance()
