import { relations } from 'drizzle-orm';
import { integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  fullName: text('full_name'),
  phone: text('phone'),
  city: text('city'),
  customerMarket: text('customer_market').default('domestic').notNull(),
  senderCountry: text('sender_country'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const orders = pgTable('orders', {
  id: serial('id').primaryKey(),
  orderNumber: text('order_number').notNull().unique(),
  userId: integer('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  customerName: text('customer_name').notNull(),
  recipientPhone: text('recipient_phone').notNull(),
  city: text('city').notNull(),
  customerMarket: text('customer_market').notNull(),
  senderCountry: text('sender_country'),
  dealCode: text('deal_code'),
  discountPkr: integer('discount_pkr').default(0).notNull(),
  deliverySlot: text('delivery_slot').notNull(),
  paymentMethod: text('payment_method').notNull(),
  subtotalPkr: integer('subtotal_pkr').notNull(),
  deliveryFeePkr: integer('delivery_fee_pkr').notNull(),
  totalPkr: integer('total_pkr').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const orderItems = pgTable('order_items', {
  id: serial('id').primaryKey(),
  orderId: integer('order_id')
    .references(() => orders.id, { onDelete: 'cascade' })
    .notNull(),
  productId: text('product_id').notNull(),
  productName: text('product_name').notNull(),
  productCategory: text('product_category').notNull(),
  variantId: text('variant_id').notNull(),
  variantLabel: text('variant_label').notNull(),
  variantSpec: text('variant_spec').notNull(),
  unitPricePkr: integer('unit_price_pkr').notNull(),
  quantity: integer('quantity').notNull(),
  cardMessage: text('card_message'),
});

export const usersRelations = relations(users, ({ many }) => ({
  orders: many(orders),
}));

export const ordersRelations = relations(orders, ({ one, many }) => ({
  customer: one(users, {
    fields: [orders.userId],
    references: [users.id],
  }),
  items: many(orderItems),
}));

export const orderItemsRelations = relations(orderItems, ({ one }) => ({
  order: one(orders, {
    fields: [orderItems.orderId],
    references: [orders.id],
  }),
}));
