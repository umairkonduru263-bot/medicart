import { ClipboardList, HeartPulse, Pill, Sparkles } from "lucide-react"

const categories = [
  { id: "all", name: "All", icon: ClipboardList, accent: "bg-slate-100 text-slate-700" },
  { id: "tablets", name: "Tablets", icon: Pill, accent: "bg-emerald-100 text-emerald-700" },
  { id: "syrups-tonics", name: "Syrups & Tonics", icon: HeartPulse, accent: "bg-amber-100 text-amber-700" },
  { id: "injections", name: "Injections", icon: Sparkles, accent: "bg-sky-100 text-sky-700" },
  { id: "first-aid", name: "First Aid", icon: ClipboardList, accent: "bg-blue-100 text-blue-700" },
  { id: "health-devices", name: "Health Devices", icon: HeartPulse, accent: "bg-green-100 text-green-700" },
  { id: "diabetes-care", name: "Diabetes Care", icon: Pill, accent: "bg-purple-100 text-purple-700" },
  { id: "vitamins", name: "Vitamins", icon: Sparkles, accent: "bg-pink-100 text-pink-700" },
  { id: "bp-care", name: "BP Care", icon: ClipboardList, accent: "bg-red-100 text-red-700" },
  { id: "cold-care", name: "Cold Care", icon: HeartPulse, accent: "bg-indigo-100 text-indigo-700" },
]

const Categories = ({ selectedCategory, onCategoryChange }) => {
  return (
    <section className="mt-8 rounded-[2rem] bg-white p-6 shadow-[0_24px_50px_rgba(15,23,42,0.08)] sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-emerald-600">Quick categories</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900">Shop by health category</h2>
        </div>
        <span className="hidden text-sm text-slate-500 sm:block">Fast delivery, curated picks</span>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        {categories.map((category) => {
          const Icon = category.icon
          return (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                selectedCategory === category.id
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <Icon className="h-4 w-4" />
              {category.name}
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default Categories
