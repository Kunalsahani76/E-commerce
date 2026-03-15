export type AppUser = {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  authProvider: 'gmail' | 'phone';
  token?: string;
};

export type CartItem = {
  id: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
};

export type AddToCartInput = {
  id: string;
  name: string;
  image: string;
  price: number;
};
