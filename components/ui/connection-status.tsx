"use client"

import { useState, useEffect } from "react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Wifi, WifiOff } from "lucide-react"
import { apiService } from "@/lib/api"

export function ConnectionStatus() {
  const [isOnline, setIsOnline] = useState(true)
  const [isApiHealthy, setIsApiHealthy] = useState(true)

  useEffect(() => {
    const checkConnection = () => {
      setIsOnline(navigator.onLine)
    }

    const checkApiHealth = async () => {
      try {
        const healthy = await apiService.healthCheck()
        setIsApiHealthy(healthy)
      } catch {
        setIsApiHealthy(false)
      }
    }

    // Check initial status
    checkConnection()
    checkApiHealth()

    // Listen for online/offline events
    window.addEventListener("online", checkConnection)
    window.addEventListener("offline", checkConnection)

    // Check API health periodically
    const healthInterval = setInterval(checkApiHealth, 30000) // Every 30 seconds

    return () => {
      window.removeEventListener("online", checkConnection)
      window.removeEventListener("offline", checkConnection)
      clearInterval(healthInterval)
    }
  }, [])

  if (isOnline && isApiHealthy) {
    return null
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-50 p-4">
     
    </div>
  )
}
