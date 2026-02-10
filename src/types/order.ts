export type OrderStatus = 'CONFIRMED' | 'PREPARING' | 'READY' | 'DELIVERED';

export type Order = {
  id: string;
  bakeryId: string;
  customerId: string;
  customerName: string;
  orderDate: string; // ISO
  pickupSlotStart: string;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: OrderStatus;
  pickupCode: string;
  itemCount: number;
};

export type OrderItem = {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
};
