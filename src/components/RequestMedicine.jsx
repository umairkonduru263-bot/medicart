import { MessageCircle, CheckCircle, XCircle } from "lucide-react"

const RequestMedicine = ({ requestText, onRequestChange, onRequestSubmit, message }) => {
  return (
    <section className="rounded-[2rem] bg-white p-6 shadow-[0_24px_50px_rgba(15,23,42,0.08)]">
      <div className="flex items-center gap-4">
        <div className="rounded-3xl bg-amber-100 p-3 text-amber-700">
          <MessageCircle className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-slate-900">Request medicine</h3>
          <p className="mt-1 text-sm text-slate-500">Can't find a medicine? Let us know and we'll source it.</p>
        </div>
      </div>

      {message && (
        <div className={`mt-4 flex items-center gap-3 rounded-3xl p-4 ${
          message.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
        }`}>
          {message.type === 'success' ? (
            <CheckCircle className="h-5 w-5" />
          ) : (
            <XCircle className="h-5 w-5" />
          )}
          <span className="text-sm font-medium">{message.text}</span>
        </div>
      )}

      <form onSubmit={onRequestSubmit} className="mt-6 space-y-4">
        <input
          type="text"
          value={requestText}
          onChange={onRequestChange}
          placeholder="Enter medicine name"
          className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-100"
        />
        <button
          type="submit"
          className="w-full rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          Send request
        </button>
      </form>
    </section>
  )
}

export default RequestMedicine
