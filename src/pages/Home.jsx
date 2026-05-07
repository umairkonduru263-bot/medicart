import { useMemo, useState, useCallback, useRef, useEffect } from "react"
import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Categories from "../components/Categories"
import ProductGrid from "../components/ProductGrid"
import ProductDetails from "../components/ProductDetails"
import PrescriptionUpload from "../components/PrescriptionUpload"
import RequestMedicine from "../components/RequestMedicine"
import CartBar from "../components/CartBar"
import CartDrawer from "../components/CartDrawer"
import CheckoutModal from "../components/CheckoutModal"
import LoginModal from "../components/LoginModal"
import Footer from "../components/Footer"
import OrderHistory from "../components/OrderHistory"
import SettingsModal from "../components/SettingsModal"
import LocationModal from "../components/LocationModal"
import medicines, {categories} from '../data/medicines'
const Home = () => {
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [cartItems, setCartItems] = useState([])
  const [prescriptionFile, setPrescriptionFile] = useState(null)
  const [requestText, setRequestText] = useState("")
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [checkoutKey, setCheckoutKey] = useState(0)
  const [requestMessage, setRequestMessage] = useState(null)
  const [user, setUser] = useState(null)
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [orderSuccess, setOrderSuccess] = useState(false)
  const [orderId, setOrderId] = useState("")
  const [orderHistory, setOrderHistory] = useState([])
  const [isOrderHistoryOpen, setIsOrderHistoryOpen] = useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [isLocationOpen, setIsLocationOpen] = useState(false)
  const [settings, setSettings] = useState({
    name: "",
    mobile: "",
    defaultLocation: "",
    darkMode: false,
    notifications: true,
  })
  const [location, setLocation] = useState(null)
  const toastTimer = useRef(null)

  const filteredMedicines = useMemo(() => {
    let filtered = medicines

    if (selectedCategory !== "all") {
      filtered = filtered.filter((item) => item.categoryId === selectedCategory)
    }

    if (search.trim()) {
      filtered = filtered.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase())
      )
    }

    return filtered
  }, [search, selectedCategory])

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)
  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0)

  const deliveryFee = useMemo(() => (cartTotal > 499 || cartTotal === 0 ? 0 : 40), [cartTotal])
  const discount = useMemo(() => Math.floor(cartTotal * 0.1), [cartTotal])
  const finalTotal = useMemo(() => cartTotal + deliveryFee - discount, [cartTotal, deliveryFee, discount])

  const locationSummary = location ? `${location.city}, ${location.pincode}` : "Bangalore"
  const savedLocationAddress = location ? `${location.fullAddress}, ${location.city}, ${location.state} - ${location.pincode}` : ""

  useEffect(() => {
    return () => clearTimeout(toastTimer.current)
  }, [])

  const showToast = useCallback((text, type = "success") => {
    clearTimeout(toastTimer.current)
    setToast({ text, type })
    toastTimer.current = setTimeout(() => setToast(null), 3000)
  }, [])

  const handleSearchChange = useCallback((event) => {
    setSearch(event.target.value)
  }, [])

  const handleCategoryChange = useCallback((category) => {
    setSelectedCategory(category)
  }, [])

  const handleAddToCart = useCallback(
    (medicine, quantityChange = 1) => {
      setCartItems((current) => {
        const existing = current.find((item) => item.id === medicine.id)
        if (existing) {
          const newQuantity = existing.quantity + quantityChange
          if (newQuantity <= 0) {
            showToast(`${medicine.name} removed from cart`, "warning")
            return current.filter((item) => item.id !== medicine.id)
          }
          showToast(`${medicine.name} updated in cart`)
          return current.map((item) =>
            item.id === medicine.id ? { ...item, quantity: newQuantity } : item
          )
        }
        if (quantityChange > 0) {
          showToast(`${medicine.name} added to cart`)
          return [...current, { ...medicine, quantity: quantityChange }]
        }
        return current
      })
    },
    [showToast]
  )

  const handleIncrement = useCallback((id) => {
    setCartItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    )
  }, [])

  const handleDecrement = useCallback((id) => {
    setCartItems((current) =>
      current
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(item.quantity - 1, 1) } : item
        )
        .filter((item) => item.quantity > 0)
    )
  }, [])

  const handleRemoveFromCart = useCallback(
    (id) => {
      setCartItems((current) => current.filter((item) => item.id !== id))
      showToast("Item removed from cart", "warning")
    },
    [showToast]
  )

  const handleClearCart = useCallback(() => {
    setCartItems([])
    showToast("Cart cleared", "warning")
  }, [showToast])

  const handleFileChange = (event) => {
    const file = event.target.files?.[0] || null
    setPrescriptionFile(file)
  }

  const handleRequestChange = (event) => {
    setRequestText(event.target.value)
  }

  const handleRequestSubmit = (event) => {
    event.preventDefault()
    if (!requestText.trim()) {
      setRequestMessage({ type: "error", text: "Please enter a medicine name." })
      return
    }
    setRequestText("")
    setRequestMessage({ type: "success", text: `Request sent for "${requestText.trim()}"` })
    setTimeout(() => setRequestMessage(null), 3000)
  }

  const handleViewDetails = useCallback((medicine) => {
    setSelectedProduct(medicine)
  }, [])

  const handleCloseDetails = useCallback(() => {
    setSelectedProduct(null)
  }, [])

  const handleOpenCartDrawer = useCallback(() => {
    setIsCartDrawerOpen(true)
  }, [])

  const handleCloseCartDrawer = useCallback(() => {
    setIsCartDrawerOpen(false)
  }, [])

  const handleOpenCheckout = useCallback(() => {
    if (!cartItems.length) {
      showToast("Add items to your cart before checkout", "warning")
      return
    }
    setCheckoutKey((prev) => prev + 1)
    setIsCartDrawerOpen(false)
    setOrderSuccess(false)
    setIsCheckoutOpen(true)
  }, [cartItems.length, showToast])

  const handleCloseCheckout = useCallback(() => {
    setIsCheckoutOpen(false)
    setOrderSuccess(false)
  }, [])

  const handlePlaceOrder = useCallback(
    (orderData) => {
      const newOrderId = `MEDI${Math.floor(10000 + Math.random() * 90000)}`
      const orderDate = new Date()
      const newOrder = {
        id: newOrderId,
        items: cartItems.map((item) => ({
          id: item.id,
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          imageUrl: item.imageUrl,
          categoryId: item.categoryId,
        })),
        totalAmount: finalTotal,
        paymentMethod: orderData.paymentMethod,
        customerName: orderData.name,
        mobile: orderData.mobile,
        address: orderData.address,
        orderDate: orderDate.toLocaleString("en-IN", {
          dateStyle: "medium",
          timeStyle: "short",
        }),
        estimatedDelivery: "20-30 minutes",
        status: "Placed",
      }

      setOrderHistory((current) => [newOrder, ...current])
      setOrderId(newOrderId)
      setOrderSuccess(true)
      setCartItems([])
      setIsCheckoutOpen(true)
      showToast("Order placed successfully", "success")
    },
    [cartItems, finalTotal, showToast]
  )

  const handleLogin = useCallback((name, mobile) => {
    setUser({ name, mobile })
    setIsLoginModalOpen(false)
  }, [])

  const handleLogout = useCallback(() => {
    setUser(null)
  }, [])

  const handleOpenLoginModal = useCallback(() => {
    setIsLoginModalOpen(true)
  }, [])

  const handleCloseLoginModal = useCallback(() => {
    setIsLoginModalOpen(false)
  }, [])

  const handleOpenOrderHistory = useCallback(() => {
    setIsOrderHistoryOpen(true)
  }, [])

  const handleCloseOrderHistory = useCallback(() => {
    setIsOrderHistoryOpen(false)
  }, [])

  const handleOpenSettings = useCallback(() => {
    setIsSettingsOpen(true)
  }, [])

  const handleCloseSettings = useCallback(() => {
    setIsSettingsOpen(false)
  }, [])

  const handleOpenLocation = useCallback(() => {
    setIsLocationOpen(true)
  }, [])

  const handleCloseLocation = useCallback(() => {
    setIsLocationOpen(false)
  }, [])

  const handleSaveSettings = useCallback(
    (newSettings) => {
      setSettings(newSettings)
      showToast("Settings saved", "success")
    },
    [showToast]
  )

  const handleSaveLocation = useCallback(
    (newLocation) => {
      setLocation(newLocation)
      setSettings((current) => ({
        ...current,
        defaultLocation: `${newLocation.fullAddress}, ${newLocation.city} ${newLocation.pincode}`,
      }))
      showToast("Location saved", "success")
    },
    [showToast]
  )

  const getCartQuantity = useCallback(
    (medicineId) => {
      const item = cartItems.find((item) => item.id === medicineId)
      return item ? item.quantity : 0
    },
    [cartItems]
  )

  return (
    <main className="mx-auto max-w-7xl px-4 pb-8 pt-4 sm:px-6 lg:px-8">
      <Navbar
        search={search}
        onSearchChange={handleSearchChange}
        cartCount={cartCount}
        onCartClick={handleOpenCartDrawer}
        user={user}
        onLoginClick={handleOpenLoginModal}
        onLogout={handleLogout}
        onOrdersClick={handleOpenOrderHistory}
        onSettingsClick={handleOpenSettings}
        onLocationClick={handleOpenLocation}
        locationSummary={locationSummary}
      />
      <Hero />
      <Categories selectedCategory={selectedCategory} onCategoryChange={handleCategoryChange} />

      <section className="mt-8 grid gap-6 xl:grid-cols-[1.8fr_1fr] xl:items-start">
        <div className="space-y-6">
          <div className="rounded-[2rem] bg-white p-6 shadow-[0_30px_60px_rgba(15,23,42,0.08)]">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-emerald-600">Quick medicines</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-900">Top pharmacy essentials</h2>
              </div>
              <span className="rounded-3xl bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">
                {filteredMedicines.length} items
              </span>
            </div>
            <ProductGrid
              items={filteredMedicines}
              onAddToCart={handleAddToCart}
              onViewDetails={handleViewDetails}
            />
          </div>
        </div>

        <div className="space-y-6">
          <PrescriptionUpload
            prescriptionFile={prescriptionFile}
            onFileChange={handleFileChange}
          />
          <RequestMedicine
            requestText={requestText}
            onRequestChange={handleRequestChange}
            onRequestSubmit={handleRequestSubmit}
            message={requestMessage}
          />
          <CartBar
            cartItems={cartItems}
            onIncrement={handleIncrement}
            onDecrement={handleDecrement}
            onRemove={handleRemoveFromCart}
            onClear={handleClearCart}
            onCheckout={handleOpenCheckout}
            cartTotal={cartTotal}
          />
        </div>
      </section>

      <Footer />

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-3xl border border-slate-200 bg-white px-5 py-3 shadow-2xl transition-all">
          <p className="text-sm text-slate-900">{toast.text}</p>
        </div>
      )}

      <ProductDetails
        medicine={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={handleCloseDetails}
        onAddToCart={(medicine, quantityChange) => {
          handleAddToCart(medicine, quantityChange)
          handleCloseDetails()
        }}
        cartQuantity={selectedProduct ? getCartQuantity(selectedProduct.id) : 0}
      />

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={handleCloseLoginModal}
        onLogin={handleLogin}
      />

      <CartDrawer
        isOpen={isCartDrawerOpen}
        onClose={handleCloseCartDrawer}
        cartItems={cartItems}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onRemove={handleRemoveFromCart}
        onClear={handleClearCart}
        cartTotal={cartTotal}
        deliveryFee={deliveryFee}
        discount={discount}
        finalTotal={finalTotal}
        onCheckout={handleOpenCheckout}
      />

      <CheckoutModal
        key={checkoutKey}
        isOpen={isCheckoutOpen}
        onClose={handleCloseCheckout}
        cartItems={cartItems}
        cartCount={cartCount}
        cartTotal={cartTotal}
        deliveryFee={deliveryFee}
        discount={discount}
        finalTotal={finalTotal}
        onPlaceOrder={handlePlaceOrder}
        orderSuccess={orderSuccess}
        orderId={orderId}
        initialAddress={savedLocationAddress}
        initialName={settings.name || user?.name || ""}
        initialMobile={settings.mobile || user?.mobile || ""}
      />

      <OrderHistory
        isOpen={isOrderHistoryOpen}
        onClose={handleCloseOrderHistory}
        orders={orderHistory}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={handleCloseSettings}
        settings={settings}
        onSaveSettings={handleSaveSettings}
      />

      <LocationModal
        isOpen={isLocationOpen}
        onClose={handleCloseLocation}
        location={location}
        onSaveLocation={handleSaveLocation}
      />
    </main>
  )
}

export default Home
