import { 
  Refrigerator, 
  Wind, 
  Waves, 
  Tv, 
  Laptop, 
  Utensils,
  Sparkles,
  Droplet
} from 'lucide-react';

const categories = [
  {
    id: 1,
    name: 'Refrigerators',
    icon: Refrigerator,
    image: 'https://images.unsplash.com/photo-1758488438758-5e2eedf769ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVuJTIwYXBwbGlhbmNlcyUyMHJlZnJpZ2VyYXRvcnxlbnwxfHx8fDE3NzE3NDYzNjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    count: '150+ Products',
    color: 'bg-blue-50 text-blue-600'
  },
  {
    id: 2,
    name: 'Washing Machines',
    icon: Waves,
    image: 'https://images.unsplash.com/photo-1624381987697-3f93d65ddeea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXNoaW5nJTIwbWFjaGluZSUyMGxhdW5kcnl8ZW58MXx8fHwxNzcxNjgxMDI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    count: '80+ Products',
    color: 'bg-purple-50 text-purple-600'
  },
  {
    id: 3,
    name: 'Air Conditioners',
    icon: Wind,
    image: 'https://images.unsplash.com/photo-1698479603408-1a66a6d9e80f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXIlMjBjb25kaXRpb25lciUyMGh2YWN8ZW58MXx8fHwxNzcxNzQ2MzY0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    count: '120+ Products',
    color: 'bg-cyan-50 text-cyan-600'
  },
  {
    id: 4,
    name: 'Water Heaters',
    icon: Droplet,
    image: 'https://images.unsplash.com/photo-1769185328674-ff37869ff1c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlciUyMGhlYXRlciUyMGFwcGxpYW5jZXxlbnwxfHx8fDE3NzE3NDYzNjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    count: '45+ Products',
    color: 'bg-orange-50 text-orange-600'
  },
  {
    id: 5,
    name: 'Kitchen Appliances',
    icon: Utensils,
    image: 'https://images.unsplash.com/photo-1758279745446-2e4ba34c7d32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRjaGVuJTIwbWl4ZXIlMjBhcHBsaWFuY2VzfGVufDF8fHx8MTc3MTc0NjM2NXww&ixlib=rb-4.1.0&q=80&w=1080',
    count: '200+ Products',
    color: 'bg-green-50 text-green-600'
  },
  {
    id: 6,
    name: 'Vacuum Cleaners',
    icon: Sparkles,
    image: 'https://images.unsplash.com/photo-1647940990395-967898eb0d65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2YWN1dW0lMjBjbGVhbmVyJTIwbW9kZXJufGVufDF8fHx8MTc3MTc0NjM2NXww&ixlib=rb-4.1.0&q=80&w=1080',
    count: '60+ Products',
    color: 'bg-pink-50 text-pink-600'
  },
  {
    id: 7,
    name: 'Televisions & Smart TVs',
    icon: Tv,
    image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMHRlbGV2aXNpb24lMjBzY3JlZW58ZW58MXx8fHwxNzcxNzQ2MzY1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    count: '180+ Products',
    color: 'bg-indigo-50 text-indigo-600'
  },
  {
    id: 8,
    name: 'Computers & Electronics',
    icon: Laptop,
    image: 'https://images.unsplash.com/photo-1729496281796-8a86a171939b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlciUyMGVsZWN0cm9uaWNzfGVufDF8fHx8MTc3MTY5MzQzMXww&ixlib=rb-4.1.0&q=80&w=1080',
    count: '250+ Products',
    color: 'bg-violet-50 text-violet-600'
  }
];

export function CategoriesSection() {
  return (
    <section id="categories" className="bg-white py-16">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
            Shop by Category
          </h2>
          <p className="text-lg text-gray-600">
            Browse our wide range of home appliances and electronics
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.id}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-xl hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  
                  {/* Icon Badge */}
                  <div className={`absolute left-4 top-4 rounded-full p-3 ${category.color} shadow-lg`}>
                    <Icon className="h-6 w-6" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="mb-1 text-lg font-semibold text-gray-900 group-hover:text-primary">
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-500">{category.count}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
