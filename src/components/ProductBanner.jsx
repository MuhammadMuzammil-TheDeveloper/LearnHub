
export function ProductBanner() {
  return (
    <section className="bg-blue-950 text-white py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold mb-5">
          Welcome to LearnHub
        </h1>

        <p className="text-lg text-blue-200 max-w-2xl mb-8">
          Explore our collection of quality products.
          Find everything you need in one place.
        </p>

        <a
          href="#products"
          className="inline-block bg-white text-blue-950 px-8 py-3 rounded-lg font-semibold hover:bg-blue-100"
        >
          Explore Products
        </a>
      </div>
    </section>
  )
}
