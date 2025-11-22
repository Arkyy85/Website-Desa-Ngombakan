"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download, Eye } from "lucide-react"
import Link from "next/link"
import { useState, useEffect, useRef } from "react"

interface Regulation {
  id: number
  title: string
  description: string
  date: string
  size: string
}

interface RegulationsSidebarProps {
  regulations: Regulation[]
}

export function RegulationsSidebar({ regulations }: RegulationsSidebarProps) {
  const [visibleCount, setVisibleCount] = useState(3)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const calculateVisibleItems = () => {
      if (!containerRef.current) return

      // Get available height (viewport height - sticky top position - padding)
      const availableHeight = window.innerHeight - 80 // 80px for top offset and padding

      // Estimate height per item (approximately 160px per regulation card)
      const itemHeight = 160

      // Calculate how many items can fit
      const calculatedCount = Math.max(2, Math.floor(availableHeight / itemHeight))

      setVisibleCount(Math.min(calculatedCount, regulations.length))
    }

    calculateVisibleItems()
    window.addEventListener("resize", calculateVisibleItems)

    return () => window.removeEventListener("resize", calculateVisibleItems)
  }, [regulations.length])

  const displayedRegulations = regulations.slice(0, visibleCount)

  return (
    <div className="space-y-4" ref={containerRef}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-foreground">Peraturan Desa</h3>
        <Link href="/cadar-hukum/peraturan">
          <Button variant="link" className="p-0 h-auto text-primary hover:text-primary/80">
            Lihat Selengkapnya →
          </Button>
        </Link>
      </div>

      <div className="space-y-3">
        {displayedRegulations.map((reg) => (
          <Card key={reg.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-sm text-foreground line-clamp-2">{reg.title}</h4>
                  <p className="text-xs text-muted-foreground line-clamp-1 mt-1">{reg.description}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                <span>{reg.date}</span>
                <span>•</span>
                <span>{reg.size}</span>
              </div>

              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="flex-1 gap-2 h-8 text-xs bg-transparent">
                  <Eye className="w-3 h-3" />
                  View
                </Button>
                <Button size="sm" className="flex-1 gap-2 h-8 text-xs">
                  <Download className="w-3 h-3" />
                  Download
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
