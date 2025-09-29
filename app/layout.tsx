import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/hooks/use-auth"
import { ErrorBoundary } from "@/components/ui/error-boundary"
import { ConnectionStatus } from "@/components/ui/connection-status"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Gestion des Produits",
  description: "Application de gestion des produits avec authentification JWT",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${inter.className} dark`}>
      <body className="font-sans antialiased">
        <ErrorBoundary>
          <AuthProvider>
            <ConnectionStatus />
            {children}
          </AuthProvider>
        </ErrorBoundary>
      </body>
    </html>
  )
}
