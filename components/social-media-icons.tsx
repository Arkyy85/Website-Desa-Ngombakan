"use client"

import { Facebook, Twitter, Instagram } from "lucide-react"
import { useState } from "react"

interface SocialMedia {
  platform: "facebook" | "twitter" | "instagram"
  username: string
  url: string
}

interface SocialMediaIconsProps {
  socials?: SocialMedia[] // made optional
}

export function SocialMediaIcons({ socials = [] }: SocialMediaIconsProps) {
  const [hoveredPlatform, setHoveredPlatform] = useState<string | null>(null)

  const getIcon = (platform: string) => {
    switch (platform) {
      case "facebook":
        return <Facebook className="w-5 h-5" />
      case "twitter":
        return <Twitter className="w-5 h-5" />
      case "instagram":
        return <Instagram className="w-5 h-5" />
      default:
        return null
    }
  }

  if (!socials.length) {
    return (
      <div className="flex items-center gap-4 justify-center text-sm text-muted-foreground">
        Tidak ada sosial media
      </div>
    )
  }

  return (
    <div className="flex items-center gap-4 justify-center">
      {socials.map((social) => (
        <div key={`${social.platform}-${social.username}`} className="relative group">
          <a
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all duration-300 transform hover:scale-110"
            onMouseEnter={() => setHoveredPlatform(social.platform)}
            onMouseLeave={() => setHoveredPlatform(null)}
            aria-label={`${social.platform} - ${social.username}`}
          >
            {getIcon(social.platform)}
          </a>

          {hoveredPlatform === social.platform && (
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-foreground text-background text-xs font-medium rounded whitespace-nowrap animate-in fade-in zoom-in-95 duration-200">
              @{social.username}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-foreground"></div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
