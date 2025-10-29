"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Database, Settings, TestTube } from "lucide-react"

export function AdminNav() {
  const pathname = usePathname()

  const links = [
    {
      href: "/admin/test-connection",
      label: "Test Connection",
      icon: TestTube,
    },
    {
      href: "/admin/database",
      label: "Database",
      icon: Database,
    },
    {
      href: "/admin/settings",
      label: "Settings",
      icon: Settings,
    },
  ]

  return (
    <nav className="bg-white border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-6 h-16">
          <Link href="/" className="font-bold text-lg">
            Admin Panel
          </Link>
          <div className="flex gap-4">
            {links.map((link) => {
              const Icon = link.icon
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    pathname === link.href
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
