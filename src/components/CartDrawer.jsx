import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react"

const CartDrawer = ({
  isOpen,
  onClose,
  cartItems,
  onIncrement,
  onDecrement,
  onRemove,
  onClear,
  cartTotal,
  deliveryFee,
  discount,
  finalTotal,
  onCheckout,
}) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1 bg-slate-900/50 backdrop-blur-sm" onClick={onClose} />
      <div className="w-full max-w-md transform overflow-hidden bg-white shadow-2xl transition duration-300 ease-out">
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-slate-200 p-6">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-emerald-600">Cart summary</p>
              <h2 className="mt-1 text-xl font-semibold text-slate-900">Your basket</h2>
            </div>
            <button
              onClick={onClose}
              className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {cartItems.length ? (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-sm">
                    <div className="flex items-start gap-4">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="h-16 w-16 rounded-2xl object-contain"
                      />
                      <div className="flex-1">
                        <h3 className="text-base font-semibold text-slate-900">{item.name}</h3>
                        <p className="text-sm text-slate-500">₹{item.price} each</p>
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <div className="flex items-center gap-2 rounded-full bg-white p-1 shadow-sm">
                            <button
                              onClick={() => onDecrement(item.id)}
                              className="rounded-full p-2 text-slate-600 transition hover:bg-slate-100"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className="min-w-[2rem] text-center text-sm font-semibold text-slate-900">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onIncrement(item.id)}
                              className="rounded-full p-2 text-slate-600 transition hover:bg-slate-100"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                          <button
                            onClick={() => onRemove(item.id)}
                            className="rounded-full p-2 text-red-500 transition hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-slate-500">
                <ShoppingBag className="h-12 w-12 text-slate-300" />
                <div>
                  <p className="text-lg font-semibold text-slate-900">Your cart is empty</p>
                  <p className="mt-2 text-sm">Add medicines to continue shopping.</p>
                </div>
                <button
                  onClick={onClose}
                  className="rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                  Continue shopping
                </button>
              </div>
            )}
          </div>

          <div className="border-t border-slate-200 bg-slate-50 p-6">
            <div className="space-y-3 text-sm text-slate-600">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-900">₹{cartTotal}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Delivery fee</span>
                <span className="font-semibold text-slate-900">₹{deliveryFee}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Discount</span>
                <span className="text-emerald-700">-₹{discount}</span>
              </div>
              <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-base font-semibold text-slate-900">
                <span>Total</span>
                <span>₹{finalTotal}</span>
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <button
                onClick={onClose}
                className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Continue shopping
              </button>
              <button
                type="button"
                onClick={onCheckout}
                disabled={!cartItems.length}
                className="rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
              >
                Checkout
              </button>
            </div>
            {cartItems.length > 0 && (
              <button
                onClick={onClear}
                className="mt-4 w-full rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Clear cart
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartDrawer