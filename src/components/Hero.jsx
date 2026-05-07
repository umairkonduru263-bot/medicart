import { Truck, HeartPulse } from "lucide-react"

const Hero = () => {
  return (
    <section className="mt-6 overflow-hidden rounded-[2rem] bg-gradient-to-r from-emerald-600 via-emerald-500 to-lime-400 p-6 text-white shadow-[0_28px_80px_rgba(16,185,129,0.22)] sm:p-10">
      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr] lg:items-center">
        <div className="space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium backdrop-blur-sm">
            <Truck className="h-4 w-4" />
            Express pharmacy delivery in 20 minutes
          </span>
          <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
            Medicine delivery that feels fast and friendly.
          </h1>
          <p className="max-w-xl text-base text-white/90 sm:text-lg">
            Order essential medicines, health care supplies, and wellness items with same-day delivery.
            Trusted care wrapped in a Blinkit-style quick-commerce experience.
          </p>
          <div className="flex flex-wrap gap-3">
            <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-emerald-700 shadow-lg transition hover:bg-slate-100">
              Shop medicines
            </button>
            <button className="rounded-full border border-white/60 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20">
              Explore categories
            </button>
          </div>
        </div>

        <div className="rounded-[2rem] bg-white/10 p-6 text-white shadow-inner backdrop-blur-sm sm:p-8">
          <div className="mb-5 flex items-center justify-between rounded-3xl bg-white/15 px-4 py-3">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-white/75">Today’s deal</p>
              <p className="mt-1 text-lg font-semibold">Wellness essentials</p>
            </div>
            <HeartPulse className="h-6 w-6 text-rose-200" />
          </div>
          <div className="space-y-4">
            <div className="rounded-3xl bg-white/15 p-4">
              <p className="text-sm text-white/80">Free delivery on orders over 499</p>
            </div>
            <div className="rounded-3xl bg-white/15 p-4">
              <p className="text-sm text-white/80">Upload prescription securely for fast approval</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
