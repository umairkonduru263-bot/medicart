import { useEffect, useState } from "react"
import { X } from "lucide-react"

const SettingsModal = ({ isOpen, onClose, settings, onSaveSettings }) => {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    defaultLocation: "",
    darkMode: false,
    notifications: true,
  })
  const [message, setMessage] = useState("")

  useEffect(() => {
    if (isOpen) {
      setForm({
        name: settings?.name || "",
        mobile: settings?.mobile || "",
        defaultLocation: settings?.defaultLocation || "",
        darkMode: settings?.darkMode || false,
        notifications: settings?.notifications ?? true,
      })
      setMessage("")
    }
  }, [isOpen, settings])

  if (!isOpen) return null

  const handleChange = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const handleSave = () => {
    onSaveSettings(form)
    setMessage("Settings saved successfully")
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-2xl rounded-[2rem] bg-white p-5 shadow-2xl ring-1 ring-slate-200 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Settings</p>
            <h2 className="mt-1 text-2xl font-semibold text-slate-900">Edit your preferences</h2>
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
            <span className="text-sm font-semibold text-slate-700">User name</span>
            <input
              value={form.name}
              onChange={(event) => handleChange("name", event.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              placeholder="Your name"
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-slate-700">Mobile number</span>
            <input
              value={form.mobile}
              onChange={(event) => handleChange("mobile", event.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              placeholder="10-digit mobile"
              inputMode="numeric"
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-slate-700">Default delivery location</span>
            <textarea
              value={form.defaultLocation}
              onChange={(event) => handleChange("defaultLocation", event.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              rows={3}
              placeholder="Saved delivery location summary"
            />
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <span className="text-sm font-semibold text-slate-700">Dark mode</span>
              <button
                type="button"
                onClick={() => handleChange("darkMode", !form.darkMode)}
                className={`h-8 w-14 rounded-full transition ${form.darkMode ? "bg-emerald-600" : "bg-slate-300"}`}
              >
                <span className={`block h-7 w-7 rounded-full bg-white shadow-sm transition ${form.darkMode ? "translate-x-6" : "translate-x-1"}`} />
              </button>
            </label>

            <label className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <span className="text-sm font-semibold text-slate-700">Notifications</span>
              <button
                type="button"
                onClick={() => handleChange("notifications", !form.notifications)}
                className={`h-8 w-14 rounded-full transition ${form.notifications ? "bg-emerald-600" : "bg-slate-300"}`}
              >
                <span className={`block h-7 w-7 rounded-full bg-white shadow-sm transition ${form.notifications ? "translate-x-6" : "translate-x-1"}`} />
              </button>
            </label>
          </div>
        </div>

        {message && (
          <div className="mt-4 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {message}
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={handleSave}
            className="rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            Save settings
          </button>
        </div>
      </div>
    </div>
  )
}

export default SettingsModal
