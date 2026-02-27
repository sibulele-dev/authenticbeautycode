export default function ProductDetailLoading() {
  return (
    <div className="container mx-auto px-4 py-8 animate-pulse">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Image Placeholder */}
        <div>
          <div className="relative w-full aspect-square overflow-hidden rounded-lg bg-gray-200"></div>
          <div className="grid grid-cols-4 gap-2 mt-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="relative aspect-square rounded-lg bg-gray-200"></div>
            ))}
          </div>
        </div>

        {/* Details Placeholder */}
        <div className="space-y-6">
          <div className="h-10 bg-gray-200 rounded w-3/4"></div> {/* Title */}
          <div className="h-6 bg-gray-200 rounded w-1/4"></div> {/* Category */}
          <div className="h-8 bg-gray-200 rounded w-1/2"></div> {/* Price */}
          <div className="h-4 bg-gray-200 rounded w-full"></div> {/* Description line 1 */}
          <div className="h-4 bg-gray-200 rounded w-11/12"></div> {/* Description line 2 */}
          <div className="h-4 bg-gray-200 rounded w-5/6"></div> {/* Description line 3 */}

          <div className="flex items-center gap-2">
            <div className="h-6 bg-gray-200 rounded w-24"></div> {/* Availability */}
            <div className="h-6 bg-gray-200 rounded w-20"></div>
          </div>

          {/* Shade Selection Placeholder */}
          <div>
            <div className="h-6 bg-gray-200 rounded w-20 mb-2"></div>
            <div className="flex gap-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-10 w-20 bg-gray-200 rounded-md"></div>
              ))}
            </div>
          </div>

          {/* Add to Cart Button Placeholder */}
          <div className="h-14 bg-gray-200 rounded-md w-full"></div>
        </div>
      </div>

      {/* Related Products Placeholder */}
      <div className="mt-16">
        <div className="h-8 bg-gray-200 rounded w-1/3 mb-8"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-card rounded-lg shadow-sm overflow-hidden">
              <div className="w-full h-48 bg-gray-200"></div>
              <div className="p-4 space-y-2">
                <div className="h-5 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
