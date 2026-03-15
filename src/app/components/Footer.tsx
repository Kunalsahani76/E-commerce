import { 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  CreditCard,
  Smartphone
} from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-accent text-accent-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <span className="text-xl font-bold">JK</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">JK DIGITAL HUB</h3>
                <p className="text-xs text-gray-400">Your Tech Partner</p>
              </div>
            </div>
            <p className="mb-4 text-sm text-gray-300">
              Your trusted destination for premium home appliances and consumer electronics. 
              Quality products, competitive prices, and exceptional service.
            </p>
            <div className="flex gap-3">
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-primary">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-primary">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-primary">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-primary">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Return & Refund</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-white">Categories</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-primary transition-colors">Refrigerators</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Washing Machines</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Air Conditioners</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Water Heaters</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Kitchen Appliances</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Televisions</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Computers & Laptops</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-white">Contact Info</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 flex-shrink-0 text-primary" />
                <span>193/k, Shatabdipuram,Gorakhpur, Uttar Pradesh 273014</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 flex-shrink-0 text-primary" />
                <a href="tel:+916386051996" className="hover:text-primary transition-colors">
                  +916386051996
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Smartphone className="h-5 w-5 flex-shrink-0 text-primary" />
                <a href="tel:+919451560221" className="hover:text-primary transition-colors">
                  +919451560221
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 flex-shrink-0 text-primary" />
                <a href="mailto:kunalsahani76@gmail.com" className="hover:text-primary transition-colors">
                  kunalsahani76@gmail.com
                </a>
              </li>
            </ul>

            {/* Business Hours */}
            <div className="mt-4 rounded-lg bg-white/5 p-3">
              <p className="mb-1 text-xs font-semibold text-white">Business Hours</p>
              <p className="text-xs text-gray-400">Mon - Sat: 9:00 AM - 8:00 PM</p>
              <p className="text-xs text-gray-400">Sunday: 10:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="text-center md:text-left">
              <p className="mb-2 text-sm font-semibold text-white">We Accept</p>
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex h-8 items-center rounded bg-white px-3">
                  <CreditCard className="h-5 w-5 text-gray-700" />
                  <span className="ml-1 text-xs font-semibold text-gray-700">Visa</span>
                </div>
                <div className="flex h-8 items-center rounded bg-white px-3">
                  <CreditCard className="h-5 w-5 text-gray-700" />
                  <span className="ml-1 text-xs font-semibold text-gray-700">Mastercard</span>
                </div>
                <div className="flex h-8 items-center rounded bg-white px-3">
                  <CreditCard className="h-5 w-5 text-gray-700" />
                  <span className="ml-1 text-xs font-semibold text-gray-700">Amex</span>
                </div>
                <div className="flex h-8 items-center rounded bg-white px-3">
                  <span className="text-xs font-semibold text-gray-700">PayPal</span>
                </div>
                <div className="flex h-8 items-center rounded bg-white px-3">
                  <span className="text-xs font-semibold text-gray-700">Apple Pay</span>
                </div>
              </div>
            </div>

            <div className="text-center md:text-right">
              <p className="mb-2 text-sm font-semibold text-white">Secure Shopping</p>
              <div className="flex items-center gap-2">
                <div className="flex h-8 items-center rounded bg-green-500 px-3">
                  <span className="text-xs font-semibold text-white">🔒 SSL Secured</span>
                </div>
                <div className="flex h-8 items-center rounded bg-blue-500 px-3">
                  <span className="text-xs font-semibold text-white">✓ Verified</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10 bg-black/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col items-center justify-between gap-2 text-sm text-gray-400 md:flex-row">
            <p>© 2024 JK DIGITAL HUB. All rights reserved.</p>
            <p className="text-xs">
              Designed with ❤️ for Better Shopping Experience
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
