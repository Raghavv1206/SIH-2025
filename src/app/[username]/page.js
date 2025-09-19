"use client"
import React, { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { notFound } from "next/navigation"

// Import your pages/components
import TouristPage from "../../../components/touristpage"
import ArtisanPage from "../../../components/artisan"
import GovtPage from "../../../components/govt"

const Username = () => {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [userType, setUserType] = useState(null)

  useEffect(() => {
    if (status === "loading") return

    if (!session) {
      router.push("/login") // Redirect to login if not logged in
    } else {
      // Save user type from session
      setUserType(session.user.type)
      setLoading(false)
    }
  }, [session, status, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading...
      </div>
    )
  }

  // Render page based on type
  const renderPage = () => {
    switch (userType) {
      case "tourist":
        return <TouristPage />
      case "artisan":
        return <ArtisanPage />
      case "government":
        return <GovtPage />
      default:
        return notFound()
    }
  }

  return <>{renderPage()}</>
}

export default Username
