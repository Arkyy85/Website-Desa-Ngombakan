import Link from "next/link"
import { MapPin, Phone, Mail, Facebook, Instagram, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-foreground">Desa Ngombakan</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Website resmi Desa Ngombakan, Kabupaten Sukoharjo. Menyediakan informasi dan layanan untuk masyarakat desa.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-foreground">Tautan Cepat</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/profil" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Profil Desa
                </Link>
              </li>
              <li>
                <Link
                  href="/struktur-pemerintahan"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Struktur Pemerintahan
                </Link>
              </li>
              <li>
                <Link href="/berita" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Berita
                </Link>
              </li>
              <li>
                <Link href="/galeri" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Galeri
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-foreground">Layanan</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/aduan" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Aduan Masyarakat
                </Link>
              </li>
              <li>
                <Link
                  href="/cadar-hukum"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Cadar Hukum Desa
                </Link>
              </li>
              <li>
                <Link href="/koperasi" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Koperasi Merah Putih
                </Link>
              </li>
              <li>
                <Link href="/artikel" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Artikel
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-foreground">Kontak</h3>
            <ul className="space-y-3">
              <li className="flex gap-3 text-sm text-muted-foreground">
                <MapPin className="w-5 h-5 flex-shrink-0 text-primary" />
                <span>Jl. Raya Desa Ngombakan, Kec. Lembeyan, Kab. Sukoharjo, Jawa Timur</span>
              </li>
              <li className="flex gap-3 text-sm text-muted-foreground">
                <Phone className="w-5 h-5 flex-shrink-0 text-primary" />
                <span>(0351) 123-4567</span>
              </li>
              <li className="flex gap-3 text-sm text-muted-foreground">
                <Mail className="w-5 h-5 flex-shrink-0 text-primary" />
                <span>info@desangombakan.id</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Desa Ngombakan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
