"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Mail, Phone, MapPin } from "lucide-react"
import { SocialMediaIcons } from "@/components/social-media-icons"
import { useEffect, useState } from "react"
import { perangkatDesaAPI } from "@/lib/api/endpoints"
import type { PerangkatDesa } from "@/lib/api/types"
import { SkeletonLoader } from "@/components/skeleton-loader"

export default function PerangkatDesaPage() {
  const [perangkatList, setPerangkatList] = useState<PerangkatDesa[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await perangkatDesaAPI.getAll()
        if (response.success && response.data) {
          const sortedData = response.data.sort((a, b) => a.urutan - b.urutan)
          setPerangkatList(sortedData)
        }
      } catch (error) {
        console.error("Error fetching perangkat desa:", error)
        setPerangkatList([])
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const kepalaDesa = perangkatList.find((p) => p.jabatan.toLowerCase().includes("kepala desa"))
  const otherPerangkat = perangkatList.filter((p) => !p.jabatan.toLowerCase().includes("kepala desa"))

  if (loading) {
    return (
      <div className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Perangkat Desa</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Susunan organisasi dan perangkat Desa Ngombakan periode 2021-2027
            </p>
          </div>
          <SkeletonLoader />
        </div>
      </div>
    )
  }

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Perangkat Desa</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Susunan organisasi dan perangkat Desa Ngombakan periode 2021-2027
          </p>
        </div>

        {kepalaDesa && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-6 text-center text-foreground">Kepala Desa</h2>
            <Card className="max-w-2xl mx-auto">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="w-48 h-48 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                    <img
                      src={kepalaDesa.foto || "/placeholder.svg?height=300&width=300"}
                      alt={kepalaDesa.nama}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2 text-foreground text-center md:text-left">
                      {kepalaDesa.nama}
                    </h3>
                    <p className="text-lg text-primary font-medium mb-4 text-center md:text-left">
                      {kepalaDesa.jabatan}
                    </p>
                    <div className="space-y-2 mb-4">
                      {kepalaDesa.telepon && (
                        <div className="flex items-center gap-2 justify-center md:justify-start text-muted-foreground">
                          <Phone className="w-4 h-4 flex-shrink-0" />
                          <span className="text-sm">{kepalaDesa.telepon}</span>
                        </div>
                      )}
                      {kepalaDesa.email && (
                        <div className="flex items-center gap-2 justify-center md:justify-start text-muted-foreground">
                          <Mail className="w-4 h-4 flex-shrink-0" />
                          <a
                            href={`mailto:${kepalaDesa.email}`}
                            className="text-sm hover:text-primary transition-colors"
                          >
                            {kepalaDesa.email}
                          </a>
                        </div>
                      )}
                      {kepalaDesa.alamat && (
                        <div className="flex items-start gap-2 justify-center md:justify-start text-muted-foreground">
                          <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{kepalaDesa.alamat}</span>
                        </div>
                      )}
                    </div>
                    <SocialMediaIcons
                      socials={
                        [
                          kepalaDesa.facebook && {
                            platform: "facebook" as const,
                            username: kepalaDesa.facebook,
                            url: kepalaDesa.facebook.startsWith("http")
                              ? kepalaDesa.facebook
                              : `https://${kepalaDesa.facebook}`,
                          },
                          kepalaDesa.twitter && {
                            platform: "twitter" as const,
                            username: kepalaDesa.twitter,
                            url: kepalaDesa.twitter.startsWith("http")
                              ? kepalaDesa.twitter
                              : `https://${kepalaDesa.twitter}`,
                          },
                          kepalaDesa.instagram && {
                            platform: "instagram" as const,
                            username: kepalaDesa.instagram,
                            url: kepalaDesa.instagram.startsWith("http")
                              ? kepalaDesa.instagram
                              : `https://${kepalaDesa.instagram}`,
                          },
                        ].filter(Boolean) as Array<{
                          platform: "facebook" | "twitter" | "instagram"
                          username: string
                          url: string
                        }>
                      }
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {otherPerangkat.length > 0 && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-6 text-center text-foreground">Perangkat Desa</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {otherPerangkat.map((perangkat) => (
                <Card key={perangkat.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-full aspect-square rounded-lg overflow-hidden mb-4 bg-muted">
                      <img
                        src={perangkat.foto || "/placeholder.svg?height=200&width=200"}
                        alt={perangkat.nama}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="font-bold text-lg mb-1 text-foreground text-center">{perangkat.nama}</h3>
                    <p className="text-sm text-primary font-medium mb-3 text-center">{perangkat.jabatan}</p>

                    <div className="space-y-2 mb-4 text-xs text-muted-foreground">
                      {perangkat.telepon && (
                        <div className="flex items-center gap-2 justify-center">
                          <Phone className="w-3 h-3 flex-shrink-0" />
                          <span>{perangkat.telepon}</span>
                        </div>
                      )}
                      {perangkat.email && (
                        <div className="flex items-center gap-2 justify-center">
                          <Mail className="w-3 h-3 flex-shrink-0" />
                          <a
                            href={`mailto:${perangkat.email}`}
                            className="hover:text-primary transition-colors break-words"
                          >
                            {perangkat.email}
                          </a>
                        </div>
                      )}
                      {perangkat.alamat && (
                        <div className="flex items-start gap-2 justify-center">
                          <MapPin className="w-3 h-3 flex-shrink-0 mt-0.5" />
                          <span className="text-center break-words">{perangkat.alamat}</span>
                        </div>
                      )}
                    </div>

                    <SocialMediaIcons
                      socials={
                        [
                          perangkat.facebook && {
                            platform: "facebook" as const,
                            username: perangkat.facebook,
                            url: perangkat.facebook.startsWith("http")
                              ? perangkat.facebook
                              : `https://${perangkat.facebook}`,
                          },
                          perangkat.twitter && {
                            platform: "twitter" as const,
                            username: perangkat.twitter,
                            url: perangkat.twitter.startsWith("http")
                              ? perangkat.twitter
                              : `https://${perangkat.twitter}`,
                          },
                          perangkat.instagram && {
                            platform: "instagram" as const,
                            username: perangkat.instagram,
                            url: perangkat.instagram.startsWith("http")
                              ? perangkat.instagram
                              : `https://${perangkat.instagram}`,
                          },
                        ].filter(Boolean) as Array<{
                          platform: "facebook" | "twitter" | "instagram"
                          username: string
                          url: string
                        }>
                      }
                    />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {!loading && perangkatList.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Data perangkat desa belum tersedia.</p>
          </div>
        )}
      </div>
    </div>
  )
}
