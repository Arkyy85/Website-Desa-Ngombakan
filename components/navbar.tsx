"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  const toggleDropdown = (menu: string) => {
    setOpenDropdown(openDropdown === menu ? null : menu)
  }

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">N</span>
            </div>
            <div className="hidden md:block">
              <div className="font-bold text-lg text-foreground">Desa Ngombakan</div>
              <div className="text-xs text-muted-foreground">Kabupaten Sukoharjo</div>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Beranda
            </Link>

            {/* Profil Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors">
                Profil
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <Link href="/profil" className="block px-4 py-2 text-sm text-foreground hover:bg-muted rounded-t-lg">
                  Profil Desa
                </Link>
                <Link
                  href="/struktur-pemerintahan"
                  className="block px-4 py-2 text-sm text-foreground hover:bg-muted rounded-b-lg"
                >
                  Struktur Pemerintahan
                </Link>
              </div>
            </div>

            {/* Lembaga Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors">
                Lembaga
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-56 bg-card border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <Link
                  href="/lembaga/rt"
                  className="block px-4 py-2 text-sm text-foreground hover:bg-muted rounded-t-lg"
                >
                  Rukun Tetangga (RT)
                </Link>
                <Link href="/lembaga/rw" className="block px-4 py-2 text-sm text-foreground hover:bg-muted">
                  Rukun Warga (RW)
                </Link>
                <Link href="/lembaga/bpd" className="block px-4 py-2 text-sm text-foreground hover:bg-muted">
                  Badan Permusyawaratan Desa
                </Link>
                <Link href="/lembaga/pkk" className="block px-4 py-2 text-sm text-foreground hover:bg-muted">
                  PKK
                </Link>
                <Link href="/lembaga/karang-taruna" className="block px-4 py-2 text-sm text-foreground hover:bg-muted">
                  Karang Taruna
                </Link>
                <Link
                  href="/lembaga/posyandu"
                  className="block px-4 py-2 text-sm text-foreground hover:bg-muted rounded-b-lg"
                >
                  Posyandu
                </Link>
              </div>
            </div>

            <Link href="/berita" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Berita
            </Link>
            <Link href="/artikel" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Artikel
            </Link>
            <Link href="/agenda" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Agenda
            </Link>
            <Link href="/galeri" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Galeri
            </Link>

            {/* Layanan Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors">
                Layanan
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full right-0 mt-2 w-64 bg-card border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <Link href="/aduan" className="block px-4 py-2 text-sm text-foreground hover:bg-muted rounded-t-lg">
                  Aduan Masyarakat
                </Link>
                <Link href="/cadar-hukum" className="block px-4 py-2 text-sm text-foreground hover:bg-muted">
                  Cadar Hukum Desa
                </Link>
                <Link href="/layanan/kartu-keluarga" className="block px-4 py-2 text-sm text-foreground hover:bg-muted">
                  Kartu Keluarga (KK)
                </Link>
                <Link href="/layanan/ktp" className="block px-4 py-2 text-sm text-foreground hover:bg-muted">
                  Kartu Tanda Penduduk (KTP)
                </Link>
                <Link href="/layanan/akta-kelahiran" className="block px-4 py-2 text-sm text-foreground hover:bg-muted">
                  Akta Kelahiran
                </Link>
                <Link href="/koperasi" className="block px-4 py-2 text-sm text-foreground hover:bg-muted rounded-b-lg">
                  Koperasi Merah Putih
                </Link>
              </div>
            </div>

            <Link
              href="/admin/test-connection"
              className="text-sm font-medium text-accent hover:text-accent/80 transition-colors"
            >
              Admin
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-2">
              <Link href="/" className="px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-lg">
                Beranda
              </Link>

              {/* Profil Mobile */}
              <div>
                <button
                  onClick={() => toggleDropdown("profil")}
                  className="w-full flex items-center justify-between px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-lg"
                >
                  Profil
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${openDropdown === "profil" ? "rotate-180" : ""}`}
                  />
                </button>
                {openDropdown === "profil" && (
                  <div className="ml-4 mt-1 flex flex-col gap-1">
                    <Link href="/profil" className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg">
                      Profil Desa
                    </Link>
                    <Link
                      href="/struktur-pemerintahan"
                      className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg"
                    >
                      Struktur Pemerintahan
                    </Link>
                  </div>
                )}
              </div>

              {/* Lembaga Mobile */}
              <div>
                <button
                  onClick={() => toggleDropdown("lembaga")}
                  className="w-full flex items-center justify-between px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-lg"
                >
                  Lembaga
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${openDropdown === "lembaga" ? "rotate-180" : ""}`}
                  />
                </button>
                {openDropdown === "lembaga" && (
                  <div className="ml-4 mt-1 flex flex-col gap-1">
                    <Link
                      href="/lembaga/rt"
                      className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg"
                    >
                      Rukun Tetangga (RT)
                    </Link>
                    <Link
                      href="/lembaga/rw"
                      className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg"
                    >
                      Rukun Warga (RW)
                    </Link>
                    <Link
                      href="/lembaga/bpd"
                      className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg"
                    >
                      Badan Permusyawaratan Desa
                    </Link>
                    <Link
                      href="/lembaga/pkk"
                      className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg"
                    >
                      PKK
                    </Link>
                    <Link
                      href="/lembaga/karang-taruna"
                      className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg"
                    >
                      Karang Taruna
                    </Link>
                    <Link
                      href="/lembaga/posyandu"
                      className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg"
                    >
                      Posyandu
                    </Link>
                  </div>
                )}
              </div>

              <Link href="/berita" className="px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-lg">
                Berita
              </Link>
              <Link href="/artikel" className="px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-lg">
                Artikel
              </Link>
              <Link href="/agenda" className="px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-lg">
                Agenda
              </Link>
              <Link href="/galeri" className="px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-lg">
                Galeri
              </Link>

              {/* Layanan Mobile */}
              <div>
                <button
                  onClick={() => toggleDropdown("layanan")}
                  className="w-full flex items-center justify-between px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-lg"
                >
                  Layanan
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${openDropdown === "layanan" ? "rotate-180" : ""}`}
                  />
                </button>
                {openDropdown === "layanan" && (
                  <div className="ml-4 mt-1 flex flex-col gap-1">
                    <Link href="/aduan" className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg">
                      Aduan Masyarakat
                    </Link>
                    <Link
                      href="/cadar-hukum"
                      className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg"
                    >
                      Cadar Hukum Desa
                    </Link>
                    <Link
                      href="/layanan/kartu-keluarga"
                      className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg"
                    >
                      Kartu Keluarga (KK)
                    </Link>
                    <Link
                      href="/layanan/ktp"
                      className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg"
                    >
                      Kartu Tanda Penduduk (KTP)
                    </Link>
                    <Link
                      href="/layanan/akta-kelahiran"
                      className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg"
                    >
                      Akta Kelahiran
                    </Link>
                    <Link
                      href="/koperasi"
                      className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg"
                    >
                      Koperasi Merah Putih
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/admin/test-connection"
                className="px-4 py-2 text-sm font-medium text-accent hover:bg-muted rounded-lg"
              >
                Admin
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
