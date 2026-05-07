import {memo} from 'react'
import {Eye, Minus, Plus} from 'lucide-react'
import {fallbackMedicineImage} from '../data/medicines'

const ProductCard = ({
  medicine,
  cartItem,
  addToCart,
  decreaseCart,
  openProductDetails,
}) => {
  return (
    <article className="group rounded-[28px] border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="flex h-40 items-center justify-center overflow-hidden rounded-3xl bg-slate-50">
        <img
          src={medicine.imageUrl}
          alt={medicine.name}
          loading="lazy"
          decoding="async"
          onError={event => {
            event.currentTarget.onerror = null
            event.currentTarget.src = fallbackMedicineImage
          }}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="mt-4">
        <p className="text-xs font-black uppercase tracking-[0.25em] text-green-700">
          {medicine.category}
        </p>

        <div className="mt-2 flex items-start justify-between gap-3">
          <h3 className="min-h-[56px] text-lg font-black leading-tight text-slate-950">
            {medicine.name}
          </h3>

          <p className="shrink-0 rounded-full bg-green-50 px-3 py-2 font-black text-green-700">
            ₹{medicine.price}
          </p>
        </div>

        <p className="text-sm text-slate-500">
          {medicine.dosage} • {medicine.quantity}
        </p>

        <p className="mt-3 min-h-[48px] text-sm leading-6 text-slate-500">
          {medicine.description}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => openProductDetails(medicine)}
            className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 py-3 text-sm font-bold text-slate-700 transition hover:border-green-600 hover:text-green-700"
          >
            <Eye size={16} />
            Details
          </button>

          {cartItem ? (
            <div className="flex items-center justify-center gap-4 rounded-2xl bg-green-700 py-3 font-black text-white">
              <button type="button" onClick={() => decreaseCart(medicine)}>
                <Minus size={16} />
              </button>

              <span>{cartItem.quantity}</span>

              <button type="button" onClick={() => addToCart(medicine)}>
                <Plus size={16} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => addToCart(medicine)}
              className="flex items-center justify-center gap-2 rounded-2xl bg-green-700 py-3 text-sm font-black text-white transition hover:bg-green-800"
            >
              <Plus size={16} />
              Add
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

export default memo(ProductCard)