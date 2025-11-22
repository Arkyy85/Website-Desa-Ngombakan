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
              Website resmi Desa Ngombakan, Kabupaten Sukoharjo. Menyediakan informasi dan layanan untuk masyarakat
              desa.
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
                <span>Jalan Kenanga No.01, Desa Ngombakan, Kec. Polokarto, Kabupaten Sukoharjo, Jawa Tengah 57555</span>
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

          <div className="md:col-span-2 lg:col-span-1">
            <h3 className="font-bold text-lg mb-4 text-foreground">Lokasi Kantor</h3>
            <div className="aspect-video rounded-lg overflow-hidden border border-border shadow-md">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.087!2d110.8641154!3d-7.628355!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a3d0d26d6e3b1%3A0x4c89a8bc043323d9!2sKantor%20Kepala%20Desa%20Ngombakan%20Polokarto!5e0!3m2!1sen!2sid!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Desa Ngombakan. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground mt-2">UNNES GIAT 13</p>
        </div>
      </div>
    </footer>
  )
}
