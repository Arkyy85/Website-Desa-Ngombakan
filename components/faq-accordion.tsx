"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

interface FAQItem {
  id: number
  question: string
  answer: string
}

interface FAQAccordionProps {
  items: FAQItem[]
  initialVisibleCount?: number
}

export function FAQAccordion({ items, initialVisibleCount = 3 }: FAQAccordionProps) {
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const [showAll, setShowAll] = useState(false)

  const visibleItems = showAll ? items : items.slice(0, initialVisibleCount)

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground">Pertanyaan Umum</h2>

      <div className="space-y-3">
        {visibleItems.map((item) => (
          <Card key={item.id} className="overflow-hidden">
            <button
              onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
              className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors text-left"
            >
              <span className="font-semibold text-foreground">{item.question}</span>
              <ChevronDown
                className={`w-5 h-5 text-muted-foreground transition-transform ${
                  expandedId === item.id ? "rotate-180" : ""
                }`}
              />
            </button>

            {expandedId === item.id && (
              <CardContent className="p-4 pt-0 border-t">
                <p className="text-muted-foreground leading-relaxed">{item.answer}</p>
              </CardContent>
            )}
          </Card>
        ))}
      </div>

      {!showAll && items.length > initialVisibleCount && (
        <div className="text-center pt-4">
          <Button variant="outline" onClick={() => setShowAll(true)} className="gap-2">
            Lihat Semuanya ({items.length - initialVisibleCount} lebih)
          </Button>
        </div>
      )}
    </div>
  )
}
