import { MapPin, Search, ShoppingCart, User, LogOut, ClipboardList, Settings } from "lucide-react"

const Navbar = ({
  search,
  onSearchChange,
  cartCount,
  onCartClick,
  user,
  onLoginClick,
  onLogout,
  onOrdersClick,
  onSettingsClick,
  onLocationClick,
  locationSummary,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="rounded-3xl bg-emerald-600 px-4 py-3 text-lg font-semibold text-white shadow-md">
            MediCart
          </div>
          <button
            onClick={onLocationClick}
            className="flex items-center gap-2 rounded-3xl bg-slate-100 px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-200"
          >
            <MapPin className="h-4 w-4 text-emerald-600" />
            <span>Deliver to {locationSummary}</span>
          </button>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative block w-full sm:w-[320px]">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={onSearchChange}
              placeholder="Search medicines, tablets, and more"
              className="w-full rounded-full border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOrdersClick}
              className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
            >
              <ClipboardList className="h-4 w-4" />
              Orders
            </button>
            <button
              onClick={onSettingsClick}
              className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
            >
              <Settings className="h-4 w-4" />
              Settings
            </button>
            {user ? (
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white">
                  <User className="h-4 w-4" />
                  {user.name}
                </span>
                <button
                  onClick={onLogout}
                  className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={onLoginClick}
                className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
              >
                <User className="h-4 w-4" />
                Login
              </button>
            )}
            <button
              onClick={onCartClick}
              className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-emerald-700"
            >
              <ShoppingCart className="h-4 w-4" />
              Cart ({cartCount})
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
