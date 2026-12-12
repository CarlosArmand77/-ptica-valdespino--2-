export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  hoverImage?: string;
  material: string;
  category: 'Polarizado';
  shape: 'Aviador' | 'Redondo' | 'Cuadrado' | 'Cat Eye';
  imageScale?: number;
  description?: string;
  frameColors?: string[];
  lensColors?: string[];
  variants?: {
    frame: string;
    lens: string;
    image: string;
  }[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  toggleCart: () => void;
  isCartOpen: boolean;
  total: number;
}

export interface AppointmentRequest {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
}