import { notFound } from "next/navigation"
import { lembagaAPI } from "@/lib/api/endpoints"
import { LembagaTemplate } from "@/components/lembaga-template"

interface LembagaPageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function LembagaPage({ params }: LembagaPageProps) {
  try {
    const { slug } = await params
    console.log("[v0] Fetching lembaga with slug:", slug)

    const response = await lembagaAPI.getAll()
    console.log("[v0] Lembaga response:", response)

    if (!response.success || !response.data) {
      notFound()
    }

    const lembagaList = Array.isArray(response.data) ? response.data : [response.data]
    const lembaga = lembagaList.find((item) => {
      // Convert nama_lembaga to slug format (lowercase, replace spaces with hyphens)
      const itemSlug = item.nama_lembaga.toLowerCase().replace(/\s+/g, "-")
      return itemSlug === slug || item.nama_lembaga === slug
    })

    console.log("[v0] Lembaga data:", lembaga)

    if (!lembaga) {
      console.log("[v0] Lembaga not found for slug:", slug)
      notFound()
    }

    // Fetch perangkat lembaga
    console.log("[v0] Fetching perangkat for lembaga_id:", lembaga.id)
    const perangkatResponse = await lembagaAPI.getPengurus(lembaga.id)
    console.log("[v0] Perangkat response:", perangkatResponse)
    const perangkat = perangkatResponse.success ? perangkatResponse.data : []
    console.log("[v0] Perangkat data count:", perangkat?.length || 0)

    return <LembagaTemplate lembagaData={lembaga} pengurusList={perangkat || []} />
  } catch (error) {
    console.error("[v0] Error loading lembaga:", error)
    notFound()
  }
}
