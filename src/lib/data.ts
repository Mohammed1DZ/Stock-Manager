import type { Product, Supplier, Customer, Purchase, Sale } from './types';

export const products: Product[] = [
  { id: 'prod-001', name: 'Excavator Bucket', stock: 25, price: 4500, image: 'https://picsum.photos/seed/bucket/200/200' },
  { id: 'prod-002', name: 'Bulldozer Blade', stock: 15, price: 7500, image: 'https://picsum.photos/seed/blade/200/200' },
  { id: 'prod-003', name: 'Crane Hook Block', stock: 30, price: 3200, image: 'https://picsum.photos/seed/hook/200/200' },
  { id: 'prod-004', name: 'Hydraulic Cylinder', stock: 50, price: 1800, image: 'https://picsum.photos/seed/cylinder/200/200' },
  { id: 'prod-005', name: 'Engine Gasket Kit', stock: 150, price: 250, image: 'https://picsum.photos/seed/gasket/200/200' },
  { id: 'prod-006', name: 'Heavy Duty Track Chain', stock: 40, price: 5500, image: 'https://picsum.photos/seed/chain/200/200' },
];

export const suppliers: Supplier[] = [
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

export const purchases: Purchase[] = [
    { id: 'pur-001', supplierId: 'sup-001', date: new Date('2023-10-01'), items: [{productId: 'prod-001', quantity: 10, price: 4200}], total: 42000 },
    { id: 'pur-002', supplierId: 'sup-003', date: new Date('2023-10-05'), items: [{productId: 'prod-004', quantity: 20, price: 1650}], total: 33000 },
    { id: 'pur-003', supplierId: 'sup-002', date: new Date('2023-10-10'), items: [{productId: 'prod-002', quantity: 5, price: 7000}], total: 35000 },
];

export const sales: Sale[] = [
    { id: 'sal-001', customerId: 'cust-001', date: new Date('2023-10-03'), items: [{productId: 'prod-001', quantity: 2, price: 4500}], total: 9000 },
    { id: 'sal-002', customerId: 'cust-002', date: new Date('2023-10-07'), items: [{productId: 'prod-004', quantity: 5, price: 1800}, {productId: 'prod-005', quantity: 10, price: 250}], total: 11500 },
    { id: 'sal-003', customerId: 'cust-003', date: new Date('2023-10-12'), items: [{productId: 'prod-006', quantity: 1, price: 5500}], total: 5500 },
];
