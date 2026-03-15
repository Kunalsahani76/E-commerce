import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Homeowner',
    rating: 5,
    comment: 'Amazing service! Bought a Samsung refrigerator and the delivery was super fast. The installation team was professional and courteous. Highly recommend JK Digital Hub!',
    image: 'https://images.unsplash.com/photo-1766853297154-3dcb4d3b38f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHJldmlldyUyMHNhdGlzZmFjdGlvbnxlbnwxfHx8fDE3NzE3NDYzNjh8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 2,
    name: 'Arjun Mehta',
    role: 'Business Owner',
    rating: 5,
    comment: 'Best prices in town! I furnished my entire office with laptops and electronics from here. Great quality products and excellent customer support throughout the process.',
    image: 'https://images.unsplash.com/photo-1766853297154-3dcb4d3b38f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHJldmlldyUyMHNhdGlzZmFjdGlvbnxlbnwxfHx8fDE3NzE3NDYzNjh8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 3,
    name: 'Neha Verma',
    role: 'Home Chef',
    rating: 5,
    comment: 'Love my new kitchen appliances! The quality is outstanding and the warranty coverage gives me peace of mind. JK Digital Hub is now my go-to store for all electronics.',
    image: 'https://images.unsplash.com/photo-1766853297154-3dcb4d3b38f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHJldmlldyUyMHNhdGlzZmFjdGlvbnxlbnwxfHx8fDE3NzE3NDYzNjh8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 4,
    name: 'Rohit Yadav',
    role: 'Tech Enthusiast',
    rating: 5,
    comment: 'Purchased a 4K Smart TV during their sale. Unbeatable price and the product quality is top-notch. The team helped me choose the right model for my needs. 5 stars!',
    image: 'https://images.unsplash.com/photo-1766853297154-3dcb4d3b38f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHJldmlldyUyMHNhdGlzZmFjdGlvbnxlbnwxfHx8fDE3NzE3NDYzNjh8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 5,
    name: 'Ananya Kapoor',
    role: 'Interior Designer',
    rating: 5,
    comment: 'Professional service from start to finish. I recommend JK Digital Hub to all my clients. Their range of products and commitment to customer satisfaction is impressive.',
    image: 'https://images.unsplash.com/photo-1766853297154-3dcb4d3b38f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHJldmlldyUyMHNhdGlzZmFjdGlvbnxlbnwxfHx8fDE3NzE3NDYzNjh8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 6,
    name: 'Vikram Singh',
    role: 'Software Engineer',
    rating: 5,
    comment: 'Great experience! Ordered a washing machine online and it arrived exactly on time. The product is genuine and works perfectly. Will definitely shop here again!',
    image: 'https://images.unsplash.com/photo-1766853297154-3dcb4d3b38f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHJldmlldyUyMHNhdGlzZmFjdGlvbnxlbnwxfHx8fDE3NzE3NDYzNjh8MA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export function Testimonials() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
            What Our Customers Say
          </h2>
          <p className="text-lg text-gray-600">
            Join thousands of satisfied customers across the nation
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-lg"
            >
              {/* Quote Icon */}
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Quote className="h-5 w-5 text-primary" />
              </div>

              {/* Rating */}
              <div className="mb-4 flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Comment */}
              <p className="mb-6 text-gray-600 leading-relaxed">
                "{testimonial.comment}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-blue-600 text-white font-semibold">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>

              {/* Decorative Element */}
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/5 transition-transform group-hover:scale-110"></div>
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-green-50 px-6 py-3 text-green-700">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-200">
              ✓
            </div>
            <span className="font-semibold">Trusted by 10,000+ Happy Customers</span>
          </div>
        </div>
      </div>
    </section>
  );
}
