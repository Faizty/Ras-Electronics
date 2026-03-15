"use client"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { MessageSquare, Loader2, AlertTriangle, Copy, Check } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { getProductSeller, validateProductOwnership } from "@/lib/api"

export function ContactSellerModal({ product }) {
  const [isOpen, setIsOpen] = useState(false)
  const [sellerInfo, setSellerInfo] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [copied, setCopied] = useState(false)
  const { toast } = useToast()

  // Fetch fresh seller information when modal opens
  useEffect(() => {
    if (isOpen && product?.id) {
      fetchSellerInfo()
    }
  }, [isOpen, product?.id])

  const fetchSellerInfo = async () => {
    try {
      setLoading(true)
      setError(null)

      console.log("🔍 Fetching fresh seller info for product:", product.id)

      // Get fresh seller information
      const seller = await getProductSeller(product.id)

      // Validate that this seller actually owns the product
      const isValidOwner = await validateProductOwnership(product.id, seller.id)

      if (!isValidOwner) {
        throw new Error("Seller ownership validation failed")
      }

      console.log("✅ Seller info validated:", seller)

      setSellerInfo({
        id: seller.id,
        name: seller.name || "Unknown Seller",
        email: seller.email,
        phone: seller.phone,
      })
    } catch (error) {
      console.error("❌ Error fetching seller info:", error)
      setError(error.message)

      // Fallback to product data
      const fallbackSeller = {
        id: product.seller_id || product.sellerId || product.seller?.id,
        name: product.seller_name || product.sellerName || product.seller?.name || "Unknown Seller",
        email: product.seller_email || product.sellerEmail || product.seller?.email,
        phone: product.seller_phone || product.sellerPhone || product.seller?.phone,
      }

      if (fallbackSeller.id) {
        console.log("🔄 Using fallback seller info:", fallbackSeller)
        setSellerInfo(fallbackSeller)
        setError(null)
      } else {
        setError("Unable to identify the seller for this product")
      }
    } finally {
      setLoading(false)
    }
  }

  const handleOpenModal = () => {
    if (!product) {
      toast({
        title: "Error",
        description: "Product information is missing.",
        variant: "destructive",
      })
      return
    }

    setIsOpen(true)
  }

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(sellerInfo.email || "seller@example.com")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
    toast({
      title: "Copied",
      description: "Seller email copied to clipboard",
    })
  }

  if (!product) {
    return null
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="w-full flex items-center gap-2" onClick={handleOpenModal}>
          <MessageSquare className="h-4 w-4" />
          Contact Seller
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Contact Seller about {product.name}</DialogTitle>
          <DialogDescription>Get seller information and reach out regarding this product.</DialogDescription>
        </DialogHeader>

        <div className="py-4">
          {loading && (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin mr-2" />
              <span>Loading seller information...</span>
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-md text-red-700">
              <AlertTriangle className="h-5 w-5" />
              <div>
                <p className="font-medium">Error loading seller information</p>
                <p className="text-sm">{error}</p>
                <Button variant="outline" size="sm" className="mt-2 bg-transparent" onClick={fetchSellerInfo}>
                  Try Again
                </Button>
              </div>
            </div>
          )}

          {sellerInfo && !loading && !error && (
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-md">
                <p className="text-sm font-semibold text-blue-900 mb-2">Seller Information</p>
                <div className="space-y-2 text-sm">
                  <div>
                    <p className="text-blue-700 font-medium">Name: {sellerInfo.name}</p>
                  </div>
                  <div>
                    <p className="text-blue-700 font-medium">Email: {sellerInfo.email || "Not available"}</p>
                  </div>
                  <div>
                    <p className="text-blue-700 font-medium">Phone: {sellerInfo.phone || "Not available"}</p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gray-50 border border-gray-200 rounded-md">
                <p className="text-sm font-semibold text-gray-900 mb-2">Product</p>
                <p className="text-sm text-gray-700">{product.name}</p>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 bg-transparent" onClick={handleCopyEmail}>
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 mr-2" />
                      Copied Email
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 mr-2" />
                      Copy Email
                    </>
                  )}
                </Button>
                <Button className="flex-1" onClick={() => setIsOpen(false)}>
                  Done
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default ContactSellerModal
