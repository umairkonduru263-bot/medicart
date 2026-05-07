import { X, Clock3, Package, CheckCircle, ListChecks } from "lucide-react"

const statusStyles = {
  Placed: "bg-emerald-50 text-emerald-700",
  Packed: "bg-sky-50 text-sky-700",
  "Out for Delivery": "bg-orange-50 text-orange-700",
  Delivered: "bg-slate-50 text-slate-900",
}

const OrderHistory = ({ isOpen, onClose, orders }) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-3xl overflow-hidden rounded-[2rem] bg-white p-5 shadow-2xl ring-1 ring-slate-200 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Order history</p>
            <h2 className="mt-1 text-2xl font-semibold text-slate-900">Your recent orders</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {orders.length === 0 ? (
          <div className="mt-8 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6 text-center text-slate-700">
            <ListChecks className="mx-auto h-12 w-12 text-slate-400" />
            <p className="mt-4 text-lg font-semibold text-slate-900">No orders yet</p>
            <p className="mt-2 text-sm">Your order history will appear here after checkout.</p>
          </div>
        ) : (
          <div className="mt-6 space-y-5">
            {orders.map((order) => (
              <div key={order.id} className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-slate-500">Order ID</p>
                    <p className="mt-1 text-lg font-semibold text-slate-900">{order.id}</p>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Clock3 className="h-4 w-4" />
                      <span>{order.orderDate}</span>
                    </div>
                    <div
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[order.status] || "bg-slate-100 text-slate-700"}`}
                    >
                      {order.status}
                    </div>
                  </div>
                </div>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div className="space-y-2 rounded-3xl bg-white p-4 shadow-sm">
                    <p className="text-sm font-semibold text-slate-700">Delivery</p>
                    <p className="text-sm text-slate-600">{order.customerName} • {order.mobile}</p>
                    <p className="text-sm text-slate-600">{order.address}</p>
                  </div>
                  <div className="space-y-2 rounded-3xl bg-white p-4 shadow-sm">
                    <p className="text-sm font-semibold text-slate-700">Order summary</p>
                    <p className="text-sm text-slate-600">{order.items.length} products</p>
                    <p className="text-sm text-slate-600">Payment: {order.paymentMethod.toUpperCase()}</p>
                    <p className="text-sm text-slate-600">Total: ₹{order.totalAmount}</p>
                    <p className="text-sm text-slate-600">ETA: {order.estimatedDelivery}</p>
                  </div>
                </div>
                <div className="mt-4 space-y-3">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-white p-3">
                      <div className="h-12 w-12 rounded-2xl bg-slate-100 p-2">
                        <img src={item.imageUrl} alt={item.name} className="h-full w-full object-contain" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                        <p className="text-sm text-slate-500">Qty {item.quantity} • ₹{item.price}</p>
                      </div>
                      <p className="text-sm font-semibold text-slate-900">₹{item.price * item.quantity}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default OrderHistory
