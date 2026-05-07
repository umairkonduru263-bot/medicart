import { memo } from "react"
import ProductCard from "./ProductCard"

const ProductGrid = memo(({ items, onAddToCart, onViewDetails }) => {
  if (!items.length) {
    return (
      <div className="rounded-[1.8rem] border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-slate-500">
        No medicines match your search. Try another keyword or category.
      </div>
    )
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
      {items.map((item) => (
        <ProductCard
          key={item.id}
          medicine={item}
          onAddToCart={onAddToCart}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  )
})

ProductGrid.displayName = "ProductGrid"

export default ProductGrid
