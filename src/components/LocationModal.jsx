import { useEffect, useState } from "react"
import { X, MapPin } from "lucide-react"

const LocationModal = ({ isOpen, onClose, location, onSaveLocation }) => {
  const [form, setForm] = useState({
    fullAddress: "",
    city: "",
    state: "",
    pincode: "",
    landmark: "",
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (isOpen) {
      setForm({
        fullAddress: location?.fullAddress || "",
        city: location?.city || "",
        state: location?.state || "",
        pincode: location?.pincode || "",
        landmark: location?.landmark || "",
      })
      setErrors({})
    }
  }, [isOpen, location])

  if (!isOpen) return null

  const handleChange = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const validate = () => {
    const newErrors = {}
    if (!form.fullAddress.trim()) newErrors.fullAddress = "Full address is required"
    if (!form.city.trim()) newErrors.city = "City is required"
    if (!/^[0-9]{6}$/.test(form.pincode.trim())) newErrors.pincode = "Pincode must be 6 digits"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = () => {
    if (!validate()) return
    onSaveLocation({ ...form })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-xl rounded-[2rem] bg-white p-5 shadow-2xl ring-1 ring-slate-200 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Delivery location</p>
            <h2 className="mt-1 text-2xl font-semibold text-slate-900">Update delivery address</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-4">
          <label className="block">
            <span className="text-sm font-semibold text-slate-700">Full address</span>
            <textarea
              value={form.fullAddress}
              onChange={(event) => handleChange("fullAddress", event.target.value)}
              rows={3}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              placeholder="House / street / apartment"
            />
            {errors.fullAddress && <p className="mt-2 text-xs text-red-600">{errors.fullAddress}</p>}
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">City</span>
              <input
                value={form.city}
                onChange={(event) => handleChange("city", event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                placeholder="City"
              />
              {errors.city && <p className="mt-2 text-xs text-red-600">{errors.city}</p>}
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">State</span>
              <input
                value={form.state}
                onChange={(event) => handleChange("state", event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                placeholder="State"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Pincode</span>
              <input
                value={form.pincode}
                onChange={(event) => handleChange("pincode", event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                placeholder="6-digit pincode"
                inputMode="numeric"
              />
              {errors.pincode && <p className="mt-2 text-xs text-red-600">{errors.pincode}</p>}
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Landmark</span>
              <input
                value={form.landmark}
                onChange={(event) => handleChange("landmark", event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                placeholder="Nearby landmark (optional)"
              />
            </label>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between rounded-3xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-emerald-600" />
            <span>Saved address will be available during checkout.</span>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={handleSave}
            className="rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            Save location
          </button>
        </div>
      </div>
    </div>
  )
}

export default LocationModal
