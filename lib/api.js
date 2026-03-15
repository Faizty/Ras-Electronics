// Clean API functions - Only keeping what's actually used in the application

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"

// Mock data for products
const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "Pro Wireless Headphones",
    brand: "AudioTech",
    price: 299.99,
    discount: 15,
    category: "Electronics",
    image: "/wireless-headphones.png",
    images: ["/wireless-headphones.png", "/wireless-headphones.png", "/wireless-headphones.png"],
    rating: 4.5,
    reviews: 128,
    stock: 25,
    description: "Premium sound quality with noise cancellation",
    fullDescription: "Experience superior audio with our Pro Wireless Headphones. Features active noise cancellation, 30-hour battery life, and premium comfort for all-day wear. Perfect for music lovers and professionals alike.",
    inStock: true,
    seller: {
      id: "seller1",
      name: "AudioTech Pro",
      email: "seller1@example.com",
      rating: 4.8,
      totalReviews: 1250,
    },
    features: [
      "Active Noise Cancellation (ANC)",
      "30-hour battery life",
      "Bluetooth 5.0 connectivity",
      "Premium comfort padding",
      "Built-in microphone for calls",
      "Foldable design with carrying case",
    ],
    specifications: [
      { name: "Brand", value: "AudioTech" },
      { name: "Model", value: "Pro Series" },
      { name: "Driver Size", value: "40mm" },
      { name: "Frequency Response", value: "20Hz - 20kHz" },
      { name: "Battery Life", value: "30 hours" },
      { name: "Charging Time", value: "2 hours" },
      { name: "Weight", value: "250g" },
      { name: "Warranty", value: "2 years" },
    ],
  },
  {
    id: 2,
    name: "4K Smart TV",
    brand: "ElectroVision",
    price: 899.99,
    discount: 20,
    category: "Electronics",
    image: "/4k-smart-tv.png",
    images: ["/4k-smart-tv.png", "/4k-smart-tv.png", "/4k-smart-tv.png"],
    rating: 4.7,
    reviews: 95,
    stock: 12,
    description: "55-inch 4K Ultra HD with HDR support",
    fullDescription: "Immerse yourself in stunning visuals with our 55-inch 4K Smart TV. Features HDR10+ support, smart apps, and beautiful color accuracy. Perfect for movies, gaming, and streaming.",
    inStock: true,
    seller: {
      id: "seller2",
      name: "ElectroVision",
      email: "seller2@example.com",
      rating: 4.7,
      totalReviews: 892,
    },
    features: [
      "55-inch 4K UHD display",
      "HDR10+ technology",
      "Built-in smart apps (Netflix, Prime, etc.)",
      "120Hz refresh rate",
      "Ultra-thin bezel design",
      "Voice control compatible",
    ],
    specifications: [
      { name: "Screen Size", value: "55 inches" },
      { name: "Resolution", value: "4K UHD (3840 x 2160)" },
      { name: "Refresh Rate", value: "120Hz" },
      { name: "HDR Support", value: "HDR10+" },
      { name: "Connectivity", value: "WiFi, Bluetooth, HDMI x3, USB x2" },
      { name: "Smart Features", value: "Smart Hub with Apps" },
      { name: "Power Consumption", value: "180W" },
      { name: "Warranty", value: "2 years" },
    ],
  },
  {
    id: 3,
    name: "Gaming Laptop",
    brand: "GameTech",
    price: 1599.99,
    discount: 10,
    category: "Computers",
    image: "/gaming-laptop.png",
    images: ["/gaming-laptop.png", "/gaming-laptop.png", "/gaming-laptop.png"],
    rating: 4.6,
    reviews: 72,
    stock: 8,
    description: "High-performance gaming laptop with RTX 4080",
    fullDescription: "Unleash gaming power with our premium gaming laptop featuring RTX 4080 graphics. Intel Core i9 processor, 32GB RAM, and 1TB SSD ensure smooth performance for all games.",
    inStock: true,
    seller: {
      id: "seller5",
      name: "GameTech",
      email: "seller5@example.com",
      rating: 4.9,
      totalReviews: 456,
    },
    features: [
      "NVIDIA RTX 4080 graphics",
      "Intel Core i9 processor",
      "32GB DDR5 RAM",
      "1TB NVMe SSD",
      "165Hz gaming display",
      "Advanced cooling system",
    ],
    specifications: [
      { name: "CPU", value: "Intel Core i9-13900HX" },
      { name: "GPU", value: "NVIDIA RTX 4080" },
      { name: "RAM", value: "32GB DDR5" },
      { name: "Storage", value: "1TB NVMe SSD" },
      { name: "Display", value: "15.6 inch, 165Hz, FHD" },
      { name: "Battery Life", value: "6 hours" },
      { name: "Weight", value: "2.5kg" },
      { name: "Warranty", value: "2 years" },
    ],
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    brand: "KeyMaster",
    price: 199.99,
    discount: 12,
    category: "Accessories",
    image: "/mechanical-keyboard.png",
    images: ["/mechanical-keyboard.png", "/mechanical-keyboard.png", "/mechanical-keyboard.png"],
    rating: 4.4,
    reviews: 234,
    stock: 40,
    description: "RGB mechanical keyboard with custom switches",
    fullDescription: "Premium mechanical keyboard with customizable RGB lighting, mechanical switches, and aluminum construction. Perfect for gaming and professional work.",
    inStock: true,
    seller: {
      id: "seller3",
      name: "CameraWorld",
      email: "seller3@example.com",
      rating: 4.6,
      totalReviews: 623,
    },
    features: [
      "Mechanical cherry switches",
      "RGB LED backlighting",
      "Aluminum body construction",
      "Programmable keys",
      "USB-C connection",
      "Tenkeyless design",
    ],
    specifications: [
      { name: "Switch Type", value: "Cherry MX" },
      { name: "Key Count", value: "87 keys" },
      { name: "Color", value: "Black" },
      { name: "Backlighting", value: "RGB LED" },
      { name: "Connection", value: "USB-C" },
      { name: "Material", value: "Aluminum" },
      { name: "Weight", value: "800g" },
      { name: "Warranty", value: "1 year" },
    ],
  },
  {
    id: 5,
    name: "USB-C Hub",
    brand: "ConnectPro",
    price: 79.99,
    discount: 8,
    category: "Accessories",
    image: "/usb-c-hub.png",
    images: ["/usb-c-hub.png", "/usb-c-hub.png", "/usb-c-hub.png"],
    rating: 4.3,
    reviews: 156,
    stock: 60,
    description: "Multi-port USB-C hub with 100W power delivery",
    fullDescription: "Expand your connectivity with this compact USB-C hub. Features multiple ports including HDMI, USB 3.0, and SD card reader. 100W power delivery for fast charging.",
    inStock: true,
    seller: {
      id: "seller1",
      name: "AudioTech Pro",
      email: "seller1@example.com",
      rating: 4.8,
      totalReviews: 1250,
    },
    features: [
      "100W power delivery",
      "HDMI 2.0 output",
      "USB 3.0 ports (x3)",
      "SD/microSD card reader",
      "Compact design",
      "Aluminum construction",
    ],
    specifications: [
      { name: "Input", value: "USB-C" },
      { name: "Power Delivery", value: "100W" },
      { name: "HDMI", value: "1x 2.0 (4K@30Hz)" },
      { name: "USB Ports", value: "3x USB 3.0" },
      { name: "Card Reader", value: "SD/microSD" },
      { name: "Material", value: "Aluminum" },
      { name: "Length", value: "15cm" },
      { name: "Warranty", value: "1 year" },
    ],
  },
  {
    id: 6,
    name: "Portable SSD",
    brand: "StoragePro",
    price: 149.99,
    discount: 5,
    category: "Storage",
    image: "/portable-ssd.jpg",
    images: ["/portable-ssd.jpg", "/portable-ssd.jpg", "/portable-ssd.jpg"],
    rating: 4.8,
    reviews: 203,
    stock: 35,
    description: "1TB portable SSD with fast read/write speeds",
    fullDescription: "High-speed portable SSD with 1TB capacity. Ultra-fast read/write speeds up to 1050MB/s. Rugged, drop-proof design perfect for professionals and travelers.",
    inStock: true,
    seller: {
      id: "seller4",
      name: "FitTech",
      email: "seller4@example.com",
      rating: 4.5,
      totalReviews: 789,
    },
    features: [
      "1TB storage capacity",
      "Read speed: 1050MB/s",
      "Write speed: 900MB/s",
      "Drop-proof design",
      "Compact and lightweight",
      "USB-C connectivity",
    ],
    specifications: [
      { name: "Capacity", value: "1TB" },
      { name: "Read Speed", value: "1050MB/s" },
      { name: "Write Speed", value: "900MB/s" },
      { name: "Interface", value: "USB 3.1 Type-C" },
      { name: "Dimensions", value: "90 x 50 x 9mm" },
      { name: "Weight", value: "45g" },
      { name: "Drop Proof", value: "Up to 3m" },
      { name: "Warranty", value: "3 years" },
    ],
  },
  {
    id: 7,
    name: "Smartphone Stand",
    brand: "StandMaster",
    price: 24.99,
    discount: 25,
    category: "Accessories",
    image: "/smartphone-stand.jpg",
    images: ["/smartphone-stand.jpg", "/smartphone-stand.jpg", "/smartphone-stand.jpg"],
    rating: 4.2,
    reviews: 312,
    stock: 100,
    description: "Adjustable aluminum smartphone stand",
    fullDescription: "Premium aluminum smartphone stand with adjustable angles. Perfect for video calls, streaming, and hands-free viewing. Compatible with all phone sizes.",
    inStock: true,
    seller: {
      id: "seller2",
      name: "ElectroVision",
      email: "seller2@example.com",
      rating: 4.7,
      totalReviews: 892,
    },
    features: [
      "100% aluminum construction",
      "Adjustable viewing angles",
      "Universal phone compatibility",
      "Anti-slip design",
      "Portable and lightweight",
      "Elegant minimalist design",
    ],
    specifications: [
      { name: "Material", value: "Aluminum Alloy" },
      { name: "Compatibility", value: "All smartphones 4-7 inches" },
      { name: "Weight", value: "120g" },
      { name: "Dimensions", value: "15 x 8 x 8cm (folded)" },
      { name: "Angles", value: "0-90 degrees adjustable" },
      { name: "Color", value: "Space Gray" },
      { name: "Non-slip Base", value: "Yes" },
      { name: "Warranty", value: "1 year" },
    ],
  },
  {
    id: 8,
    name: "Webcam 1080p",
    brand: "CamPro",
    price: 89.99,
    discount: 18,
    category: "Electronics",
    image: "/webcam-1080p.jpg",
    images: ["/webcam-1080p.jpg", "/webcam-1080p.jpg", "/webcam-1080p.jpg"],
    rating: 4.5,
    reviews: 187,
    stock: 45,
    description: "1080p HD webcam with auto-focus",
    fullDescription: "Professional 1080p webcam with auto-focus, built-in microphone, and wide viewing angle. Perfect for video conferencing, streaming, and content creation.",
    inStock: true,
    seller: {
      id: "seller3",
      name: "CameraWorld",
      email: "seller3@example.com",
      rating: 4.6,
      totalReviews: 623,
    },
    features: [
      "1080p Full HD resolution",
      "Auto-focus technology",
      "Wide 78° viewing angle",
      "Built-in stereo microphone",
      "USB plug-and-play",
      "Universal compatibility",
    ],
    specifications: [
      { name: "Resolution", value: "1920 x 1080 (1080p)" },
      { name: "Frame Rate", value: "30fps" },
      { name: "Focus", value: "Auto-focus" },
      { name: "Viewing Angle", value: "78 degrees" },
      { name: "Microphone", value: "Built-in stereo" },
      { name: "Connection", value: "USB 2.0" },
      { name: "Dimensions", value: "6 x 4 x 8cm" },
      { name: "Warranty", value: "1 year" },
    ],
  },
]

const MOCK_USERS = {
  test: {
    id: "user1",
    name: "John Doe",
    email: "test@example.com",
    password: "password",
    role: "customer",
    avatar: "/placeholder-user.jpg",
  },
  customer1: {
    id: "user2",
    name: "Jane Smith",
    email: "customer@example.com",
    password: "password",
    role: "customer",
    avatar: "/placeholder-user.jpg",
  },
  seller1: {
    id: "seller1",
    name: "AudioTech Pro",
    email: "seller1@example.com",
    password: "password",
    role: "seller",
    avatar: "/placeholder-user.jpg",
  },
  seller2: {
    id: "seller2",
    name: "ElectroVision",
    email: "seller2@example.com",
    password: "password",
    role: "seller",
    avatar: "/placeholder-user.jpg",
  },
  seller3: {
    id: "seller3",
    name: "CameraWorld",
    email: "seller3@example.com",
    password: "password",
    role: "seller",
    avatar: "/placeholder-user.jpg",
  },
  seller4: {
    id: "seller4",
    name: "FitTech",
    email: "seller4@example.com",
    password: "password",
    role: "seller",
    avatar: "/placeholder-user.jpg",
  },
  seller5: {
    id: "seller5",
    name: "GameTech",
    email: "seller5@example.com",
    password: "password",
    role: "seller",
    avatar: "/placeholder-user.jpg",
  },
  seller6: {
    id: "seller6",
    name: "MobileTech",
    email: "seller6@example.com",
    password: "password",
    role: "seller",
    avatar: "/placeholder-user.jpg",
  },
}

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem("auth_token")
  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  }
}

// ===== AUTHENTICATION API FUNCTIONS =====

export async function registerUser(name, email, password, role = "customer") {
  try {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Mock validation
    if (!name || !email || !password) {
      throw new Error("All fields are required")
    }

    const { generateJwt } = await import("./jwt-utils.js")

    // Create new user in mock data
    const userId = `user_${Date.now()}`
    const newUser = {
      id: userId,
      name,
      email,
      password,
      role,
      avatar: "/placeholder-user.jpg",
    }
    MOCK_USERS[userId] = newUser

    const token = generateJwt(newUser)

    return {
      success: true,
      message: "Registration successful",
      token,
      user: { id: userId, name, email, role },
    }
  } catch (error) {
    console.error("Registration error:", error)
    throw error
  }
}

export async function loginUser(email, password) {
  try {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Find user and verify credentials properly
    const user = Object.values(MOCK_USERS).find((u) => u.email === email)

    if (!user || user.password !== password) {
      throw new Error("Invalid email or password")
    }

    const { generateJwt } = await import("./jwt-utils.js")
    const token = generateJwt(user)

    return {
      success: true,
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    }
  } catch (error) {
    console.error("Login error:", error)
    throw error
  }
}

export async function getCurrentUser() {
  try {
    const token = localStorage.getItem("auth_token")

    if (!token) {
      throw new Error("No token found")
    }

    // Extract user ID from token (mock implementation)
    await new Promise((resolve) => setTimeout(resolve, 300))

    // Return mock user data
    return {
      id: "user1",
      name: "John Doe",
      email: "john@example.com",
      role: "customer",
      avatar: "/placeholder-user.jpg",
    }
  } catch (error) {
    console.error("Get current user error:", error)
    throw error
  }
}

// ===== USER PROFILE API FUNCTIONS =====

export async function updateUserProfile(userData) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 500))

    return {
      success: true,
      message: "Profile updated successfully",
      user: userData,
    }
  } catch (error) {
    console.error("Profile update error:", error)
    throw error
  }
}

export async function uploadAvatar(formData) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 800))

    return {
      success: true,
      message: "Avatar uploaded successfully",
    }
  } catch (error) {
    console.error("Avatar upload error:", error)
    throw error
  }
}

export async function getUserAvatar(userId) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300))

    return {
      success: false,
      message: "No avatar found",
    }
  } catch (error) {
    console.error("Get avatar error:", error)
    throw error
  }
}

// ===== PRODUCT API FUNCTIONS =====

export async function getProducts(filters = {}) {
  try {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 300))

    let products = [...MOCK_PRODUCTS]

    // Apply filters
    if (filters.category) {
      products = products.filter((p) => p.category.toLowerCase() === filters.category.toLowerCase())
    }

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase()
      products = products.filter(
        (p) => p.name.toLowerCase().includes(searchTerm) || p.description.toLowerCase().includes(searchTerm),
      )
    }

    if (filters.minPrice) {
      products = products.filter((p) => p.price >= Number.parseFloat(filters.minPrice))
    }

    if (filters.maxPrice) {
      products = products.filter((p) => p.price <= Number.parseFloat(filters.maxPrice))
    }

    return products
  } catch (error) {
    console.error("Error fetching products:", error)
    throw error
  }
}

export async function getProductById(id) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300))

    const product = MOCK_PRODUCTS.find((p) => p.id === Number.parseInt(id))

    if (!product) {
      throw new Error("Product not found")
    }

    return product
  } catch (error) {
    console.error("Error fetching product:", error)
    throw error
  }
}

export async function getRelatedProducts(productId, category, limit = 4) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300))

    const relatedProducts = MOCK_PRODUCTS.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase() && p.id !== Number.parseInt(productId),
    )

    return relatedProducts.slice(0, limit)
  } catch (error) {
    console.error("Error getting related products:", error)
    return []
  }
}

export async function getSellerProducts(sellerId) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300))

    // Return mock seller products
    return MOCK_PRODUCTS.slice(0, 4)
  } catch (error) {
    console.error("Error fetching seller products:", error)
    throw error
  }
}

export async function getProductSeller(productId) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300))

    return {
      id: "seller1",
      name: "Tech Store",
      email: "seller@example.com",
      rating: 4.8,
      totalReviews: 1250,
      avatar: "/placeholder-user.jpg",
    }
  } catch (error) {
    console.error("Error fetching product seller:", error)
    throw error
  }
}

export async function validateProductOwnership(productId, sellerId) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 200))

    return sellerId === "seller1"
  } catch (error) {
    console.error("Error validating product ownership:", error)
    return false
  }
}

export async function addProduct(productData) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 500))

    const newProduct = {
      id: MOCK_PRODUCTS.length + 1,
      ...productData,
      rating: 0,
      reviews: 0,
      inStock: true,
    }

    MOCK_PRODUCTS.push(newProduct)

    return newProduct
  } catch (error) {
    console.error("Error creating product:", error)
    throw error
  }
}

export async function updateProduct(productId, updateData) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 500))

    const productIndex = MOCK_PRODUCTS.findIndex((p) => p.id === Number.parseInt(productId))

    if (productIndex === -1) {
      throw new Error("Product not found")
    }

    MOCK_PRODUCTS[productIndex] = { ...MOCK_PRODUCTS[productIndex], ...updateData }

    return MOCK_PRODUCTS[productIndex]
  } catch (error) {
    console.error("Error updating product:", error)
    throw error
  }
}

export async function deleteProduct(productId) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 500))

    const productIndex = MOCK_PRODUCTS.findIndex((p) => p.id === Number.parseInt(productId))

    if (productIndex === -1) {
      throw new Error("Product not found")
    }

    MOCK_PRODUCTS.splice(productIndex, 1)

    return {
      success: true,
      message: "Product deleted successfully",
    }
  } catch (error) {
    console.error("Error deleting product:", error)
    throw error
  }
}

// ===== REVIEW API FUNCTIONS =====

export async function getProductReviews(productId, options = {}) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300))

    // Mock reviews
    const reviews = [
      {
        id: 1,
        productId,
        userId: "user1",
        userName: "John Doe",
        rating: 5,
        title: "Excellent product!",
        comment: "Very satisfied with this purchase",
        date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        verified: true,
      },
      {
        id: 2,
        productId,
        userId: "user2",
        userName: "Jane Smith",
        rating: 4,
        title: "Good value",
        comment: "Great product at a good price",
        date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        verified: true,
      },
    ]

    return reviews
  } catch (error) {
    console.error("Error fetching reviews:", error)
    throw error
  }
}

export async function addReview(reviewData) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 500))

    return {
      id: Math.random(),
      productId: reviewData.productId,
      userId: "user1",
      userName: "You",
      rating: reviewData.rating,
      title: reviewData.title,
      comment: reviewData.comment,
      date: new Date().toISOString(),
      verified: true,
    }
  } catch (error) {
    console.error("Error adding review:", error)
    throw error
  }
}

export async function getReviewsSummary(productId) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300))

    return {
      average: 4.5,
      total: 150,
      distribution: {
        5: 75,
        4: 50,
        3: 15,
        2: 5,
        1: 5,
      },
    }
  } catch (error) {
    console.error("Error fetching review summary:", error)
    throw error
  }
}

// ===== CART API FUNCTIONS =====

export async function getCart() {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300))

    return {
      success: true,
      cart: {
        items: [],
        total: 0,
      },
    }
  } catch (error) {
    console.error("Error fetching cart:", error)
    throw error
  }
}

export async function addToCartAPI(productId, quantity = 1) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300))

    const product = MOCK_PRODUCTS.find((p) => p.id === productId)

    if (!product) {
      throw new Error("Product not found")
    }

    return {
      success: true,
      message: "Item added to cart",
      cart: {
        items: [
          {
            id: Math.random(),
            product: {
              id: product.id,
              name: product.name,
              price: product.price,
              image_url: product.image,
              image: product.image,
              stock: 100,
              discount: 0,
            },
            quantity: quantity,
          },
        ],
        total: product.price * quantity,
      },
    }
  } catch (error) {
    console.error("Error adding item to cart:", error)
    throw error
  }
}

export async function updateCartItemQuantity(cartItemId, quantity) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300))

    return {
      success: true,
      message: "Cart updated",
    }
  } catch (error) {
    console.error("Error updating cart item:", error)
    throw error
  }
}

export async function removeFromCartAPI(cartItemId) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300))

    return {
      success: true,
      message: "Item removed from cart",
    }
  } catch (error) {
    console.error("Error removing item from cart:", error)
    throw error
  }
}

export async function clearCartAPI() {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300))

    return {
      success: true,
      message: "Cart cleared",
      cart: {
        items: [],
        total: 0,
      },
    }
  } catch (error) {
    console.error("Error clearing cart:", error)
    throw error
  }
}

// ===== WISHLIST API FUNCTIONS =====

export async function getWishlist() {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300))

    return {
      items: [],
    }
  } catch (error) {
    console.error("Error fetching wishlist:", error)
    throw error
  }
}

export async function addToWishlistAPI(productId) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300))

    return {
      success: true,
      message: "Item added to wishlist",
    }
  } catch (error) {
    console.error("Error adding item to wishlist:", error)
    throw error
  }
}

export async function removeFromWishlistAPI(productId) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300))

    return {
      success: true,
      message: "Item removed from wishlist",
    }
  } catch (error) {
    console.error("Error removing item from wishlist:", error)
    throw error
  }
}

// ===== ORDER API FUNCTIONS =====

export async function createOrder(orderData) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 500))

    return {
      success: true,
      orderId: `order_${Date.now()}`,
      message: "Order created successfully",
    }
  } catch (error) {
    console.error("Error creating order:", error)
    throw error
  }
}

export async function getCustomerOrders() {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300))

    return []
  } catch (error) {
    console.error("Error fetching customer orders:", error)
    throw error
  }
}

export async function getSellerOrders(sellerId) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300))

    return []
  } catch (error) {
    console.error("Error fetching seller orders:", error)
    throw error
  }
}

export async function updateOrderStatus(orderId, status) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300))

    return {
      success: true,
      message: "Order status updated",
    }
  } catch (error) {
    console.error("Error updating order status:", error)
    throw error
  }
}

export async function markReviewHelpful(reviewId) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300))

    return {
      success: true,
      message: "Review marked as helpful",
    }
  } catch (error) {
    console.error("Error marking review as helpful:", error)
    throw error
  }
}

// ===== PAYMENT API FUNCTIONS =====

export async function initializePayment(paymentData) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 500))

    return {
      success: true,
      paymentUrl: "https://payment.example.com",
    }
  } catch (error) {
    console.error("Error initializing payment:", error)
    throw error
  }
}

export async function processOrderPayment(orderData, userData) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 500))

    const txRef = `order-${orderData.orderId || Date.now()}-${Math.random().toString(36).substring(2, 15)}`

    return {
      success: true,
      tx_ref: txRef,
      paymentUrl: "https://payment.example.com",
    }
  } catch (error) {
    console.error("Error processing order payment:", error)
    throw error
  }
}

// ===== NOTIFICATION API FUNCTIONS =====

export async function createNotification(message) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300))

    return {
      success: true,
      message: "Notification created",
    }
  } catch (error) {
    console.error("Error creating notification:", error)
    throw error
  }
}

export async function getNotifications() {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300))

    return []
  } catch (error) {
    console.error("Error fetching notifications:", error)
    return []
  }
}

// ===== UTILITY FUNCTIONS =====

export function getAllBrands() {
  return ["Apple", "Samsung", "Sony", "Microsoft", "Google", "Dell", "HP"]
}

export async function getCategories() {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300))

    return ["Electronics", "Computers", "Accessories", "Storage", "Audio", "Networking"]
  } catch (error) {
    console.error("Error fetching categories:", error)
    return []
  }
}

export async function searchProducts(query) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300))

    const searchTerm = query.toLowerCase()
    return MOCK_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(searchTerm) ||
        p.description.toLowerCase().includes(searchTerm) ||
        p.category.toLowerCase().includes(searchTerm),
    )
  } catch (error) {
    console.error("Error searching products:", error)
    return []
  }
}
