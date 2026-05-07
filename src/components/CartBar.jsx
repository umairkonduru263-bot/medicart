import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react"

const CartBar = ({ cartItems, onIncrement, onDecrement, onRemove, onClear, onCheckout, cartTotal }) => {
  return (
    <aside className="rounded-[2rem] bg-white p-6 shadow-[0_24px_50px_rgba(15,23,42,0.08)]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-emerald-600">Your cart</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900">Order summary</h2>
        </div>
        <button
          type="button"
          onClick={onClear}
          className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-200"
        >
          <Trash2 className="h-4 w-4" />
          Clear
        </button>
      </div>

      {cartItems.length ? (
        <div className="mt-6 space-y-4">
          {cartItems.map((item) => (
            <div key={item.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-3">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="h-12 w-12 rounded-xl object-contain"
                  />
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">{item.name}</h3>
                    <p className="text-sm text-slate-500">₹{item.price} each</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 rounded-full bg-white p-1 shadow-sm">
                    <button
                      type="button"
                      onClick={() => onDecrement(item.id)}
                      className="rounded-full p-2 text-slate-600 transition hover:bg-slate-100"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-[2rem] text-center text-sm font-semibold text-slate-900">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onIncrement(item.id)}
                      className="rounded-full p-2 text-slate-600 transition hover:bg-slate-100"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    className="rounded-full p-2 text-red-500 transition hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="rounded-[1.75rem] bg-emerald-50 p-5">
            <div className="flex items-center justify-between text-sm text-slate-600">
              <span>Cart total</span>
              <span className="font-semibold text-slate-900">₹{cartTotal}</span>
            </div>
            <button
              type="button"
              onClick={onCheckout}
              disabled={!cartItems.length}
              className="mt-4 w-full rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
            >
              <ShoppingBag className="mr-2 inline h-4 w-4" />
              Checkout
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-6 rounded-[1.75rem] border border-dashed border-slate-200 bg-slate-50 p-6 text-center text-slate-500">
          Your cart is empty. Add a medicine to start your order.
        </div>
      )}
    </aside>
  )
}

export default CartBar
