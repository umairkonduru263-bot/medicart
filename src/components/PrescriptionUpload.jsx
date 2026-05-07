import { UploadCloud, FileText } from "lucide-react"

const PrescriptionUpload = ({ prescriptionFile, onFileChange }) => {
  return (
    <section className="rounded-[2rem] bg-white p-6 shadow-[0_24px_50px_rgba(15,23,42,0.08)]">
      <div className="flex items-center gap-4">
        <div className="rounded-3xl bg-emerald-50 p-3 text-emerald-700">
          <UploadCloud className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-slate-900">Upload prescription</h3>
          <p className="mt-1 text-sm text-slate-500">Send your doctor's prescription for quick approval.</p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 rounded-[1.75rem] border border-dashed border-slate-200 bg-slate-50 p-5 text-sm text-slate-600">
        <label className="inline-flex cursor-pointer items-center justify-center rounded-full bg-white px-4 py-3 font-medium text-slate-900 shadow-sm transition hover:bg-slate-100">
          Select file
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            className="sr-only"
            onChange={onFileChange}
          />
        </label>
        {prescriptionFile ? (
          <div className="flex items-center gap-3 rounded-3xl bg-white p-3">
            <FileText className="h-5 w-5 text-emerald-600" />
            <span className="text-sm font-medium text-slate-900">{prescriptionFile.name}</span>
          </div>
        ) : (
          <p>Upload an image or PDF of your prescription.</p>
        )}
      </div>
    </section>
  )
}

export default PrescriptionUpload
