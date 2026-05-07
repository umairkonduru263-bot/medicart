import { useState, useEffect } from "react"
import { X, CheckCircle } from "lucide-react"

const CheckoutModal = ({
  isOpen,
  onClose,
  cartCount,
  cartTotal,
  deliveryFee,
  discount,
  finalTotal,
  onPlaceOrder,
  orderSuccess,
  orderId,
  initialAddress,
  initialName,
  initialMobile,
}) => {
  const [name, setName] = useState(initialName || "")
  const [mobile, setMobile] = useState(initialMobile || "")
  const [address, setAddress] = useState(initialAddress || "")
  const [paymentMethod, setPaymentMethod] = useState("cod")
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (isOpen) {
      setName(initialName || "")
      setMobile(initialMobile || "")
      setAddress(initialAddress || "")
      setPaymentMethod("cod")
      setErrors({})
    }
  }, [isOpen, initialAddress, initialName, initialMobile])

  if (!isOpen) return null

  const validateForm = () => {
    const newErrors = {}
    if (!name.trim()) newErrors.name = "Name is required"
    if (!mobile.trim()) {
      newErrors.mobile = "Mobile number is required"
    } else if (!/^\d{10}$/.test(mobile.trim())) {
      newErrors.mobile = "Mobile number must be 10 digits"
    }
    if (!address.trim()) newErrors.address = "Delivery address is required"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handlePlaceOrder = (event) => {
    event.preventDefault()
    if (!validateForm()) return
    onPlaceOrder({ name, mobile, address, paymentMethod })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-3 sm:p-4">
      <div className="w-full max-w-2xl overflow-hidden rounded-[1.75rem] bg-white p-5 shadow-2xl ring-1 ring-slate-200 sm:max-w-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[.65rem] uppercase tracking-[0.3em] text-emerald-600">Secure checkout</p>
            <h2 className="mt-1 text-xl font-semibold text-slate-900">Place your order</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {orderSuccess ? (
          <div className="mt-6 rounded-2xl bg-emerald-50 p-5 text-center text-emerald-900">
            <CheckCircle className="mx-auto h-10 w-10" />
            <h3 className="mt-4 text-lg font-semibold">Order confirmed!</h3>
            <p className="mt-2 text-sm text-slate-700">
              Your order <span className="font-semibold">{orderId}</span> has been placed.
            </p>
            <p className="mt-1 text-sm text-slate-700">Estimated delivery in 20–30 minutes.</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 inline-flex rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              Continue shopping
            </button>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder} className="mt-5 space-y-5">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">Customer name</span>
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                  placeholder="Enter your name"
                />
                {errors.name && <p className="mt-2 text-xs text-red-600">{errors.name}</p>}
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">Mobile number</span>
                <input
                  value={mobile}
                  onChange={(event) => setMobile(event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                  placeholder="10-digit mobile"
                  inputMode="numeric"
                />
                {errors.mobile && <p className="mt-2 text-xs text-red-600">{errors.mobile}</p>}
              </label>
            </div>

            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Delivery address</span>
              <textarea
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                rows={3}
                placeholder="Enter delivery address"
              />
              {errors.address && <p className="mt-2 text-xs text-red-600">{errors.address}</p>}
            </label>

            {initialAddress && (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
                Saved address is prefilled for faster checkout.
              </div>
            )}

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span>Products</span>
                <span className="font-semibold text-slate-900">{cartCount} items</span>
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-900">₹{cartTotal}</span>
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <span>Delivery fee</span>
                <span className="font-semibold text-slate-900">₹{deliveryFee}</span>
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <span>Discount</span>
                <span className="text-emerald-700 font-semibold">-₹{discount}</span>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 text-sm font-semibold text-slate-900">
                <span>Final payable</span>
                <span>₹{finalTotal}</span>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-semibold text-slate-700">Payment method</p>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {[
                  { id: "cod", label: "Cash on Delivery" },
                  { id: "upi", label: "UPI" },
                  { id: "card", label: "Card" },
                ].map((option) => (
                  <label
                    key={option.id}
                    className={`flex cursor-pointer items-center gap-2 rounded-2xl border px-3 py-2 text-sm transition ${paymentMethod === option.id ? "border-emerald-500 bg-emerald-50" : "border-slate-200 bg-white hover:border-slate-400"}`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={option.id}
                      checked={paymentMethod === option.id}
                      onChange={() => setPaymentMethod(option.id)}
                      className="h-4 w-4 accent-emerald-600"
                    />
                    <span className="text-sm text-slate-900">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Close
              </button>
              <button
                type="submit"
                className="w-full rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                Place Order
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export default CheckoutModal
