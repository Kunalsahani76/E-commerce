const lazerCategories = [
  {
    id: 1,
    name: 'Irons',
    tagline: 'Ultimate Glo',
    image:
      'https://images.unsplash.com/photo-1489278353717-f64c6ee8a4d2?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 2,
    name: 'Fans',
    tagline: 'Comfort Air',
    image:
      'https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 3,
    name: 'Cook-Tops',
    tagline: 'Simplify Your Kitchen Life',
    image:
      'https://images.unsplash.com/photo-1556911220-bda9f7f7597e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 4,
    name: 'Immersion Rods',
    tagline: 'Dip. Plug. Bathe',
    image:
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 5,
    name: 'Room Heaters',
    tagline: 'Stay Cozy, Stay Warm',
    image:
      'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 6,
    name: 'Water Heaters',
    tagline: 'Hot Water, Anytime',
    image:
      'https://images.unsplash.com/photo-1521804906057-1df8fdb718b7?auto=format&fit=crop&w=1200&q=80',
  },
];

export function LazerProductsPage() {
  return (
    <section className="bg-[#f1f1f1] py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">Lazer Product Range</h1>
          <p className="mt-2 text-sm text-gray-600 md:text-base">
            Discover everyday appliances from Lazer.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {lazerCategories.map((item) => (
            <article
              key={item.id}
              className="group relative h-[360px] overflow-hidden rounded-xl bg-white shadow-md"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 top-5 px-5 text-white">
                <p className="text-sm font-medium tracking-wide opacity-95">{item.tagline}</p>
              </div>
              <div className="absolute inset-x-0 bottom-5 flex justify-center px-5">
                <span className="rounded-full bg-[#0c33a8] px-5 py-2 text-sm font-semibold text-white shadow-lg">
                  {item.name}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
