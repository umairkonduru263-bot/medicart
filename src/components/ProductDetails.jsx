import {X} from 'lucide-react'
import {fallbackMedicineImage} from '../data/medicines'

const InfoRow = ({label, value}) => (
  <div className="rounded-2xl bg-slate-50 p-4">
    <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-400">
      {label}
    </p>
    <p className="mt-2 text-sm font-semibold text-slate-700">{value}</p>
  </div>
)

const ProductDetails = ({selectedProduct, closeProductDetails, addToCart}) => {
  if (!selectedProduct) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4">
      <div className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[32px] bg-white p-6 shadow-2xl">
        <button
          type="button"
          onClick={closeProductDetails}
          className="absolute right-5 top-5 rounded-full bg-slate-100 p-2 text-slate-500 transition hover:bg-slate-200"
        >
          <X size={22} />
        </button>

        <h2 className="text-2xl font-black text-slate-950">Product Details</h2>

        <div className="mt-6 grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
          <div className="flex h-64 items-center justify-center overflow-hidden rounded-3xl bg-slate-50">
            <img
              src={selectedProduct.imageUrl}
              alt={selectedProduct.name}
              loading="lazy"
              decoding="async"
              onError={event => {
                event.currentTarget.onerror = null
                event.currentTarget.src = fallbackMedicineImage
              }}
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <p className="text-xs font-black uppercase tracking-[0.25em] text-green-700">
              {selectedProduct.category}
            </p>

            <h3 className="mt-3 text-3xl font-black leading-tight text-slate-950">
              {selectedProduct.name}
            </h3>

            <p className="mt-3 text-slate-500">
              {selectedProduct.dosage} • {selectedProduct.quantity}
            </p>

            <p className="mt-5 leading-7 text-slate-600">
              {selectedProduct.description}
            </p>

            <div className="mt-6 flex items-center gap-4">
              <p className="rounded-full bg-green-50 px-5 py-3 text-2xl font-black text-green-700">
                ₹{selectedProduct.price}
              </p>

              <p className="text-slate-400 line-through">
                MRP: ₹{selectedProduct.mrp}
              </p>
            </div>

            <button
              type="button"
              onClick={() => addToCart(selectedProduct)}
              className="mt-6 w-full rounded-2xl bg-green-700 py-4 font-black text-white transition hover:bg-green-800"
            >
              Add to Cart
            </button>
          </div>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-2">
          <InfoRow label="Usage" value={selectedProduct.usage} />
          <InfoRow label="Benefits" value={selectedProduct.benefits} />
          <InfoRow label="Side Effects" value={selectedProduct.sideEffects} />
          <InfoRow label="Storage" value={selectedProduct.storage} />
          <InfoRow
            label="Prescription Required"
            value={selectedProduct.prescriptionRequired}
          />
          <InfoRow label="Manufacturer" value={selectedProduct.manufacturer} />
          <InfoRow label="Expiry Info" value={selectedProduct.expiryInfo} />
          <InfoRow label="Safety Warning" value={selectedProduct.warning} />
        </div>

        <p className="mt-6 rounded-2xl bg-yellow-50 p-4 text-sm font-semibold text-yellow-800">
          Note: Consult a doctor or pharmacist before using prescription medicines.
        </p>
      </div>
    </div>
  )
}

export default ProductDetails