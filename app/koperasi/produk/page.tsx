import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { koperasiAPI } from "@/lib/api/endpoints"
import Link from "next/link"

async function fetchProduk() {
  try {
    const response = await koperasiAPI.getProduk()
    if (response.success && response.data) {
      return response.data.filter((p) => p.is_active === 1)
    }
    return []
  } catch (error) {
    console.error("[v0] Error fetching koperasi produk:", error)
    return []
  }
}

export default async function ProdukKoperasiPage() {
  const products = await fetchProduk()

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Semua Produk</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Produk berkualitas dari Koperasi Merah Putih Desa Ngombakan
              </p>
            </div>
            <Link href="/koperasi">
              <Button variant="outline">Kembali</Button>
            </Link>
          </div>
        </div>

        {/* Products Grid */}
        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Belum ada produk tersedia</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <Card key={product.id} className="hover:shadow-lg transition-shadow">
                <div className="aspect-square overflow-hidden bg-muted">
                  <img
                    src={
                      product.gambar
                        ? `https://ftp2.hallosemarang.com/${product.gambar}`
                        : "/placeholder.svg?height=300&width=300"
                    }
                    alt={product.nama_produk}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-4">
                  {product.kategori && (
                    <div className="mb-2">
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">{product.kategori}</span>
                    </div>
                  )}
                  <h3 className="font-bold text-foreground mb-1">{product.nama_produk}</h3>
                  <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{product.deskripsi}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-primary font-bold">
                      Rp {Number.parseFloat(product.harga).toLocaleString("id-ID")}
                      {product.satuan && `/${product.satuan}`}
                    </p>
                    <span className="text-xs text-green-600 font-medium">
                      {product.stok > 0 ? `Stok: ${product.stok}` : "Habis"}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
