import { Minus, Plus, Trash2 } from 'lucide-react';
import { Button } from './ui/button';
import { useCart } from '../contexts/CartContext';

export function CartPage() {
  const { items, totalAmount, updateQuantity, removeFromCart, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <section className="bg-gray-50 py-14 md:py-16">
        <div className="container mx-auto px-4">
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
            <h1 className="text-3xl font-bold text-gray-900">Your Cart is Empty</h1>
            <p className="mt-2 text-gray-600">Add products to cart and they will appear here.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-gray-50 py-14 md:py-16">
      <div className="container mx-auto px-4">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Your Cart</h1>
          <Button variant="outline" onClick={clearCart}>
            Clear Cart
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_340px]">
          <div className="space-y-4">
            {items.map((item) => (
              <article
                key={item.id}
                className="grid grid-cols-[96px_1fr_auto] items-center gap-4 rounded-2xl border bg-white p-4 shadow-sm"
              >
                <img src={item.image} alt={item.name} className="h-24 w-24 rounded-xl object-cover" />
                <div>
                  <h3 className="text-base font-semibold text-gray-900">{item.name}</h3>
                  <p className="mt-1 text-sm text-gray-500">${item.price}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="icon" variant="outline" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
                  <Button size="icon" variant="outline" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                    <Plus className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="ghost" onClick={() => removeFromCart(item.id)}>
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </Button>
                </div>
              </article>
            ))}
          </div>

          <aside className="h-fit rounded-2xl border bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">Order Summary</h2>
            <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
              <span>Subtotal</span>
              <span className="font-semibold text-gray-900">${totalAmount.toFixed(2)}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm text-gray-600">
              <span>Shipping</span>
              <span className="font-semibold text-green-700">Free</span>
            </div>
            <div className="my-4 border-t" />
            <div className="flex items-center justify-between">
              <span className="font-semibold text-gray-900">Total</span>
              <span className="text-2xl font-bold text-primary">${totalAmount.toFixed(2)}</span>
            </div>
            <Button className="mt-5 w-full">Proceed to Buy</Button>
          </aside>
        </div>
      </div>
    </section>
  );
}
