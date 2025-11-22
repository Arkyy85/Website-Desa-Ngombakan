"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { lembagaAPI, getLayanan } from "@/lib/api/endpoints"
import type { Lembaga, Layanan } from "@/lib/api/types"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [lembagaList, setLembagaList] = useState<Lembaga[]>([])
  const [layananList, setLayananList] = useState<Layanan[]>([])

  const createSlug = (nama: string) => {
    return nama.toLowerCase().replace(/\s+/g, "-")
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [lembagaResponse, layananResponse] = await Promise.all([lembagaAPI.getAll(), getLayanan()])

        if (lembagaResponse.success && lembagaResponse.data) {
          const activeLembaga = lembagaResponse.data.filter((l) => l.is_active === 1)
          setLembagaList(activeLembaga)
        }

        if (layananResponse.success && layananResponse.data) {
          const activeLayanan = layananResponse.data
            .filter((l) => l.is_active === 1)
            .sort((a, b) => a.urutan - b.urutan)
          setLayananList(activeLayanan)
        }
      } catch (error) {
        console.error("Error fetching navbar data:", error)
      }
    }
    fetchData()
  }, [])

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
                  href="/perangkat-desa"
                  className="block px-4 py-2 text-sm text-foreground hover:bg-muted rounded-b-lg"
                >
                  Perangkat Desa
                </Link>
              </div>
            </div>

            <div className="relative group">
              <button className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors">
                Lembaga
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-56 bg-card border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                {lembagaList.length > 0 ? (
                  lembagaList.map((lembaga, index) => (
                    <Link
                      key={lembaga.id}
                      href={`/lembaga/${createSlug(lembaga.nama_lembaga)}`}
                      className={`block px-4 py-2 text-sm text-foreground hover:bg-muted ${
                        index === 0 ? "rounded-t-lg" : ""
                      } ${index === lembagaList.length - 1 ? "rounded-b-lg" : ""}`}
                    >
                      {lembaga.nama_lembaga}
                    </Link>
                  ))
                ) : (
                  <div className="px-4 py-2 text-sm text-muted-foreground">Memuat...</div>
                )}
              </div>
            </div>

            <div className="relative group">
              <button className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors">
                Informasi
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <Link href="/berita" className="block px-4 py-2 text-sm text-foreground hover:bg-muted rounded-t-lg">
                  Berita
                </Link>
                <Link href="/artikel" className="block px-4 py-2 text-sm text-foreground hover:bg-muted">
                  Artikel
                </Link>
                <Link href="/agenda" className="block px-4 py-2 text-sm text-foreground hover:bg-muted">
                  Agenda
                </Link>
                <Link href="/galeri" className="block px-4 py-2 text-sm text-foreground hover:bg-muted rounded-b-lg">
                  Galeri
                </Link>
              </div>
            </div>

            <Link href="/koperasi" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              KDMP
            </Link>

            <div className="relative group">
              <button className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors">
                Desa Anti Korupsi
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full right-0 mt-2 w-72 bg-card border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <Link
                  href="/anti-korupsi/penguatan-tata-laksana"
                  className="block px-4 py-2 text-sm text-foreground hover:bg-muted rounded-t-lg"
                >
                  Penguatan Tata Laksana
                </Link>
                <Link
                  href="/anti-korupsi/penguatan-pengawasan"
                  className="block px-4 py-2 text-sm text-foreground hover:bg-muted"
                >
                  Penguatan Pengawasan
                </Link>
                <Link
                  href="/anti-korupsi/penguatan-kualitas-pelayanan-publik"
                  className="block px-4 py-2 text-sm text-foreground hover:bg-muted"
                >
                  Penguatan Kualitas Pelayanan Publik
                </Link>
                <Link
                  href="/anti-korupsi/penguatan-partisipasi-masyarakat"
                  className="block px-4 py-2 text-sm text-foreground hover:bg-muted"
                >
                  Penguatan Partisipasi Masyarakat
                </Link>
                <Link
                  href="/anti-korupsi/kearifan-lokal"
                  className="block px-4 py-2 text-sm text-foreground hover:bg-muted rounded-b-lg"
                >
                  Kearifan Lokal
                </Link>
              </div>
            </div>

            <Link
              href="/cadar-hukum"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Cadar Hukum Desa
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
                {layananList.length > 0 ? (
                  layananList.map((layanan, index) => (
                    <Link
                      key={layanan.id}
                      href={`/layanan/${createSlug(layanan.nama_layanan)}`}
                      className={`block px-4 py-2 text-sm text-foreground hover:bg-muted ${
                        index === layananList.length - 1 ? "rounded-b-lg" : ""
                      }`}
                    >
                      {layanan.nama_layanan}
                    </Link>
                  ))
                ) : (
                  <>
                    <Link
                      href="/layanan/kartu-keluarga"
                      className="block px-4 py-2 text-sm text-foreground hover:bg-muted"
                    >
                      Kartu Keluarga (KK)
                    </Link>
                    <Link href="/layanan/ktp" className="block px-4 py-2 text-sm text-foreground hover:bg-muted">
                      Kartu Tanda Penduduk (KTP)
                    </Link>
                    <Link
                      href="/layanan/akta-kelahiran"
                      className="block px-4 py-2 text-sm text-foreground hover:bg-muted rounded-b-lg"
                    >
                      Akta Kelahiran
                    </Link>
                  </>
                )}
              </div>
            </div>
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
                      href="/perangkat-desa"
                      className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg"
                    >
                      Perangkat Desa
                    </Link>
                  </div>
                )}
              </div>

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
                    {lembagaList.length > 0 ? (
                      lembagaList.map((lembaga) => (
                        <Link
                          key={lembaga.id}
                          href={`/lembaga/${createSlug(lembaga.nama_lembaga)}`}
                          className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg"
                        >
                          {lembaga.nama_lembaga}
                        </Link>
                      ))
                    ) : (
                      <div className="px-4 py-2 text-sm text-muted-foreground">Memuat...</div>
                    )}
                  </div>
                )}
              </div>

              <div>
                <button
                  onClick={() => toggleDropdown("informasi")}
                  className="w-full flex items-center justify-between px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-lg"
                >
                  Informasi
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${openDropdown === "informasi" ? "rotate-180" : ""}`}
                  />
                </button>
                {openDropdown === "informasi" && (
                  <div className="ml-4 mt-1 flex flex-col gap-1">
                    <Link href="/berita" className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg">
                      Berita
                    </Link>
                    <Link href="/artikel" className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg">
                      Artikel
                    </Link>
                    <Link href="/agenda" className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg">
                      Agenda
                    </Link>
                    <Link href="/galeri" className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg">
                      Galeri
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/koperasi"
                className="px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-lg"
              >
                KDMP
              </Link>

              <div>
                <button
                  onClick={() => toggleDropdown("antikorupsi")}
                  className="w-full flex items-center justify-between px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-lg"
                >
                  Desa Anti Korupsi
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${openDropdown === "antikorupsi" ? "rotate-180" : ""}`}
                  />
                </button>
                {openDropdown === "antikorupsi" && (
                  <div className="ml-4 mt-1 flex flex-col gap-1">
                    <Link
                      href="/anti-korupsi/penguatan-tata-laksana"
                      className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg"
                    >
                      Penguatan Tata Laksana
                    </Link>
                    <Link
                      href="/anti-korupsi/penguatan-pengawasan"
                      className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg"
                    >
                      Penguatan Pengawasan
                    </Link>
                    <Link
                      href="/anti-korupsi/penguatan-kualitas-pelayanan-publik"
                      className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg"
                    >
                      Penguatan Kualitas Pelayanan Publik
                    </Link>
                    <Link
                      href="/anti-korupsi/penguatan-partisipasi-masyarakat"
                      className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg"
                    >
                      Penguatan Partisipasi Masyarakat
                    </Link>
                    <Link
                      href="/anti-korupsi/kearifan-lokal"
                      className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg"
                    >
                      Kearifan Lokal
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/cadar-hukum"
                className="px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-lg"
              >
                Cadar Hukum Desa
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
                    {layananList.length > 0 ? (
                      layananList.map((layanan) => (
                        <Link
                          key={layanan.id}
                          href={`/layanan/${createSlug(layanan.nama_layanan)}`}
                          className="px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg"
                        >
                          {layanan.nama_layanan}
                        </Link>
                      ))
                    ) : (
                      <>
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
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
