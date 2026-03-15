"use client"

import { createContext, useContext, useState, useEffect } from "react"
import { useAuth } from "@/context/auth-context"
import { getCart } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

const CartContext = createContext(undefined)

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()
  const { isAuthenticated, user } = useAuth()

  // Load cart from localStorage for guest users or API for authenticated users
  useEffect(() => {
    const loadCart = async () => {
      if (isAuthenticated) {
        // Load cart from API for authenticated users (normal flow)
        try {
          setIsLoading(true)
          console.log("🛒 Loading cart for authenticated user...")
          const cartData = await getCart()

          if (cartData.success && cartData.cart && cartData.cart.items) {
            console.log("🛒 Cart loaded successfully:", cartData.cart.items)
            // Transform API cart format to frontend format
            const transformedCart = cartData.cart.items.map((item) => {
              const originalPrice = item.product?.price || 0
              const discount = item.product?.discount || 0
              const discountedPrice = discount > 0 ? originalPrice * (1 - discount / 100) : originalPrice

              return {
                id: item.product?.id || "unknown",
                cartItemId: item.id,
                name: item.product?.name || "Unknown Product",
                price: discountedPrice,
                originalPrice: originalPrice,
                image: item.product?.image_url || item.product?.image || "/placeholder.svg?height=64&width=64",
                quantity: item.quantity || 1,
                stock: item.product?.stock || 0,
                discount: discount,
              }
            })
            console.log("🛒 Transformed cart:", transformedCart)
            setCart(transformedCart)
          } else {
            console.log("🛒 Empty cart or invalid response")
            setCart([])
          }
        } catch (error) {
          console.error("🛒 Error loading cart:", error)
          // Fallback to localStorage if API fails
          loadGuestCart()
        } finally {
          setIsLoading(false)
        }
      } else {
        // Load cart from localStorage for guest users
        console.log("🛒 Loading cart for guest user...")
        loadGuestCart()
      }
    }

    const loadGuestCart = () => {
      const savedCart = localStorage.getItem("cart")
      if (savedCart) {
        try {
          const parsedCart = JSON.parse(savedCart)
          console.log("🛒 Guest cart loaded:", parsedCart)
          setCart(parsedCart)
        } catch (error) {
          console.error("🛒 Error parsing cart from localStorage:", error)
          setCart([])
        }
      } else {
        console.log("🛒 No guest cart found")
        setCart([])
      }
    }

    loadCart()
  }, [isAuthenticated, user])

  // Save cart to localStorage for guest users
  useEffect(() => {
    if (!isAuthenticated) {
      localStorage.setItem("cart", JSON.stringify(cart))
    }
  }, [cart, isAuthenticated])

  // Clear cart when user logs out
  useEffect(() => {
    const handleUserChange = () => {
      setCart([])
    }

    window.addEventListener("userChanged", handleUserChange)

    return () => {
      window.removeEventListener("userChanged", handleUserChange)
    }
  }, [])

  const addToCart = (item) => {
    console.log("[v0] Adding to cart:", item)

    // Check if item already exists
    const existingItem = cart.find(
      (cartItem) => String(cartItem.id) === String(item.id) || Number(cartItem.id) === Number(item.id),
    )

    if (existingItem) {
      // Update quantity if item exists
      setCart((prevCart) =>
        prevCart.map((cartItem) =>
          String(cartItem.id) === String(item.id) || Number(cartItem.id) === Number(item.id)
            ? { ...cartItem, quantity: cartItem.quantity + (item.quantity || 1) }
            : cartItem,
        ),
      )
      toast({
        title: "Updated quantity",
        description: `${item.name} quantity has been updated.`,
      })
    } else {
      const newItem = {
        ...item,
        quantity: item.quantity || 1,
      }
      setCart((prevCart) => [...prevCart, newItem])
      toast({
        title: "Added to cart",
        description: `${item.name} has been added to your cart.`,
      })
    }
  }

  const removeFromCart = (id) => {
    console.log("[v0] Removing from cart:", id)
    setCart((prevCart) => prevCart.filter((item) => String(item.id) !== String(id) && Number(item.id) !== Number(id)))
    toast({
      title: "Removed from cart",
      description: "Item has been removed from your cart.",
    })
  }

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return
    console.log("[v0] Updating quantity:", { id, quantity })
    setCart((prevCart) =>
      prevCart.map((item) =>
        String(item.id) === String(id) || Number(item.id) === Number(id) ? { ...item, quantity } : item,
      ),
    )
  }

  const clearCart = () => {
    console.log("[v0] Clearing cart")
    setCart([])
    toast({
      title: "Cart cleared",
      description: "All items have been removed from your cart.",
    })
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isLoading,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
