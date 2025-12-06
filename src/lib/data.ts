
import type { Product, Supplier, Customer, Purchase, Sale } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImageForProduct = (productId: string) => {
  return PlaceHolderImages.find(p => p.id === productId)?.imageUrl || `https://picsum.photos/seed/${productId}/200/200`;
}

export const products: Product[] = [
  { id: 'prod-001', name: 'Excavator Bucket', reference: 'EB-HD-001', brand: 'CAT', stock: 25, purchasePrice: 3800, price: 4500, image: getImageForProduct('prod-001') },
  { id: 'prod-002', name: 'Bulldozer Blade', reference: 'BB-STD-002', brand: 'Komatsu', stock: 15, purchasePrice: 6500, price: 7500, image: getImageForProduct('prod-002') },
  { id: 'prod-003', name: 'Crane Hook Block', reference: 'CHB-20T-003', brand: 'Liebherr', stock: 30, purchasePrice: 2800, price: 3200, image: getImageForProduct('prod-003') },
  { id: 'prod-004', name: 'Hydraulic Cylinder', reference: 'HC-L-500-004', brand: 'Parker', stock: 50, purchasePrice: 1500, price: 1800, image: getImageForProduct('prod-004') },
  { id: 'prod-005', name: 'Engine Gasket Kit', reference: 'EGK-C15-005', brand: 'CAT', stock: 150, purchasePrice: 200, price: 250, image: getImageForProduct('prod-005') },
  { id: 'prod-006', name: 'Heavy Duty Track Chain', reference: 'TC-D9-006', brand: 'ITM', stock: 40, purchasePrice: 4800, price: 5500, image: getImageForProduct('prod-006') },
];

export const initialSuppliers: Supplier[] = [
  { id: 'sup-001', name: 'HeavyMetal Works', contactPerson: 'John Smith', phone: '1-800-555-0101', email: 'sales@heavymetal.com' },
  { id: 'sup-002', name: 'Global Parts Inc.', contactPerson: 'Maria Garcia', phone: '1-800-555-0102', email: 'maria.g@globalparts.com' },
  { id: 'sup-003', name: 'Forge & Foundry', contactPerson: 'Wei Chen', phone: '1-800-555-0103', email: 'w.chen@forgefoundry.net' },
];

export const customers: Customer[] = [
  { id: 'cust-001', name: 'Apex Construction', phone: '212-555-0101', email: 'purchasing@apexcon.com' },
  { id: 'cust-002', name: 'Bedrock Mining Co.', phone: '303-555-0102', email: 'supplies@bedrockmining.com' },
  { id: 'cust-003', name: 'Titan Logistics', phone: '713-555-0103', email: 'ops@titanlogistics.net' },
  { id: 'cust-004', name: 'Regional Quarry Services', phone: '404-555-0104', email: 'maintenance@regionalquarry.com' },
];

export const initialPurchases: Purchase[] = [
    { id: 'pur-001', supplierId: 'sup-001', date: new Date('2023-10-01'), items: [{productId: 'prod-001', quantity: 10, price: 4200}], total: 42000 },
    { id: 'pur-002', supplierId: 'sup-003', date: new Date('2023-10-05'), items: [{productId: 'prod-004', quantity: 20, price: 1650}], total: 33000 },
    { id: 'pur-003', supplierId: 'sup-002', date: new Date('2023-10-10'), items: [{productId: 'prod-002', quantity: 5, price: 7000}], total: 35000 },
];

export const sales: Sale[] = [
    { id: 'sal-001', customerId: 'cust-001', date: new Date('2023-10-03'), items: [{productId: 'prod-001', quantity: 2, price: 4500}], total: 9000 },
    { id: 'sal-002', customerId: 'cust-002', date: new Date('2023-10-07'), items: [{productId: 'prod-004', quantity: 5, price: 1800}, {productId: 'prod-005', quantity: 10, price: 250}], total: 11500 },
    { id: 'sal-003', customerId: 'cust-003', date: new Date('2023-10-12'), items: [{productId: 'prod-006', quantity: 1, price: 5500}], total: 5500 },
];
