import { Shield, DollarSign, Truck, Wrench, CheckCircle, Headphones } from 'lucide-react';

const features = [
  {
    icon: CheckCircle,
    title: 'Genuine Products',
    description: '100% authentic products from authorized brands with original warranty',
    color: 'bg-green-50 text-green-600'
  },
  {
    icon: DollarSign,
    title: 'Best Prices',
    description: 'Competitive pricing with regular deals and exclusive discounts',
    color: 'bg-blue-50 text-blue-600'
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Quick and safe delivery to your doorstep within 2-5 business days',
    color: 'bg-purple-50 text-purple-600'
  },
  {
    icon: Shield,
    title: 'Warranty Support',
    description: 'Extended warranty options and hassle-free claim process',
    color: 'bg-orange-50 text-orange-600'
  },
  {
    icon: Wrench,
    title: 'Easy Installation',
    description: 'Professional installation services available for all major appliances',
    color: 'bg-cyan-50 text-cyan-600'
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Round-the-clock customer support to assist with any queries',
    color: 'bg-pink-50 text-pink-600'
  }
];

export function WhyChooseUs() {
  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
            Why Choose JK DIGITAL HUB?
          </h2>
          <p className="text-lg text-gray-600">
            Your trusted partner for home appliances and electronics
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1"
              >
                <div className={`mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl ${feature.color}`}>
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 gap-6 rounded-2xl bg-gradient-to-br from-primary to-blue-700 p-8 text-white md:grid-cols-4">
          <div className="text-center">
            <div className="mb-2 text-4xl font-bold">10K+</div>
            <div className="text-sm text-blue-100">Happy Customers</div>
          </div>
          <div className="text-center">
            <div className="mb-2 text-4xl font-bold">1000+</div>
            <div className="text-sm text-blue-100">Products</div>
          </div>
          <div className="text-center">
            <div className="mb-2 text-4xl font-bold">50+</div>
            <div className="text-sm text-blue-100">Top Brands</div>
          </div>
          <div className="text-center">
            <div className="mb-2 text-4xl font-bold">24/7</div>
            <div className="text-sm text-blue-100">Support Available</div>
          </div>
        </div>
      </div>
    </section>
  );
}
