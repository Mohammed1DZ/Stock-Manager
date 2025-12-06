import type { Product, Supplier, Customer, Purchase, Sale } from './types';

export const products: Product[] = [
  { id: 'prod-001', name: 'Premium Algerian Dates', stock: 150, price: 12.5, image: 'https://picsum.photos/seed/1/200/200' },
  { id: 'prod-002', name: 'Artisanal Olive Oil', stock: 75, price: 25.0, image: 'https://picsum.photos/seed/2/200/200' },
  { id: 'prod-003', name: 'Handwoven Berber Rug', stock: 20, price: 350.0, image: 'https://picsum.photos/seed/3/200/200' },
  { id: 'prod-004', name: 'Spicy Harissa Paste', stock: 200, price: 5.75, image: 'https://picsum.photos/seed/4/200/200' },
  { id: 'prod-005', name: 'Mint Green Tea', stock: 300, price: 8.0, image: 'https://picsum.photos/seed/5/200/200' },
  { id: 'prod-006', name: 'Ceramic Tagine Pot', stock: 40, price: 45.0, image: 'https://picsum.photos/seed/6/200/200' },
];

export const suppliers: Supplier[] = [
  { id: 'sup-001', name: 'Oasis Farms', contactPerson: 'Fatima Zohra', phone: '213-555-0101', email: 'contact@oasisfarms.dz' },
  { id: 'sup-002', name: 'Mediterranean Crafts', contactPerson: 'Karim Bouzidi', phone: '213-555-0102', email: 'sales@medcrafts.dz' },
  { id: 'sup-003', name: 'Sahara Spices Co.', contactPerson: 'Amina Haddad', phone: '213-555-0103', email: 'orders@saharaspices.dz' },
];

export const customers: Customer[] = [
  { id: 'cust-001', name: 'Ali Bencherif', phone: '213-777-0101', email: 'ali.b@email.com' },
  { id: 'cust-002', name: 'Yasmina Khelifi', phone: '213-777-0102', email: 'yasmina.k@email.com' },
  { id: 'cust-003', name: 'Le Grand Bazar', phone: '213-777-0103', email: 'purchasing@legrandbazar.dz' },
  { id: 'cust-004', name: 'Hotel Aurassi', phone: '213-777-0104', email: 'concierge@aurassi.dz' },
];

export const purchases: Purchase[] = [
    { id: 'pur-001', supplierId: 'sup-001', date: new Date('2023-10-01'), items: [{productId: 'prod-001', quantity: 100, price: 10.0}], total: 1000.0 },
    { id: 'pur-002', supplierId: 'sup-003', date: new Date('2023-10-05'), items: [{productId: 'prod-004', quantity: 150, price: 4.5}], total: 675.0 },
    { id: 'pur-003', supplierId: 'sup-002', date: new Date('2023-10-10'), items: [{productId: 'prod-003', quantity: 10, price: 300.0}], total: 3000.0 },
];

export const sales: Sale[] = [
    { id: 'sal-001', customerId: 'cust-001', date: new Date('2023-10-03'), items: [{productId: 'prod-001', quantity: 5, price: 12.5}], total: 62.5 },
    { id: 'sal-002', customerId: 'cust-003', date: new Date('2023-10-07'), items: [{productId: 'prod-004', quantity: 20, price: 5.75}, {productId: 'prod-002', quantity: 10, price: 25.0}], total: 365.0 },
    { id: 'sal-003', customerId: 'cust-002', date: new Date('2023-10-12'), items: [{productId: 'prod-005', quantity: 2, price: 8.0}], total: 16.0 },
];
