export type Product = {
  id: string;
  name: string;
  stock: number;
  price: number;
  image?: string;
};

export type Supplier = {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
};

export type Customer = {
  id: string;
  name: string;
  phone: string;
  email: string;
};

type OrderItem = {
  productId: string;
  quantity: number;
  price: number; // Price at the time of transaction
};

export type Purchase = {
  id: string;
  supplierId: string;
  date: Date;
  items: OrderItem[];
  total: number;
};

export type Sale = {
  id: string;
  customerId: string;
  date: Date;
  items: OrderItem[];
  total: number;
};
