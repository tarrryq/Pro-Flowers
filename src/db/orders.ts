import { desc, eq, inArray } from 'drizzle-orm';
import { db } from './index.ts';
import { orderItems, orders, users } from './schema.ts';
import { getOrCreateUser } from './users.ts';

export interface CreateOrderItemInput {
  productId: string;
  productName: string;
  productCategory: string;
  variantId: string;
  variantLabel: string;
  variantSpec: string;
  unitPricePkr: number;
  quantity: number;
  cardMessage?: string | null;
}

export interface CreateOrderInput {
  orderNumber: string;
  customerName: string;
  recipientPhone: string;
  city: string;
  customerMarket: 'domestic' | 'international';
  senderCountry?: string | null;
  dealCode?: string | null;
  discountPkr?: number;
  deliverySlot: string;
  paymentMethod: string;
  subtotalPkr: number;
  deliveryFeePkr: number;
  totalPkr: number;
  items: CreateOrderItemInput[];
}

export async function createOrderForUser(
  uid: string,
  email: string,
  input: CreateOrderInput
) {
  try {
    const user = await getOrCreateUser(uid, email, input.customerName);

    const created = await db.transaction(async (tx) => {
      const existing = await tx
        .select()
        .from(orders)
        .where(eq(orders.orderNumber, input.orderNumber))
        .limit(1);

      if (existing[0]) {
        const existingItems = await tx
          .select()
          .from(orderItems)
          .where(eq(orderItems.orderId, existing[0].id));
        return { order: existing[0], items: existingItems };
      }

      const [insertedOrder] = await tx
        .insert(orders)
        .values({
          orderNumber: input.orderNumber,
          userId: user.id,
          customerName: input.customerName.trim(),
          recipientPhone: input.recipientPhone.trim(),
          city: input.city.trim(),
          customerMarket: input.customerMarket,
          senderCountry:
            input.customerMarket === 'international'
              ? input.senderCountry?.trim() || null
              : null,
          dealCode: input.dealCode?.trim() || null,
          discountPkr: Math.max(0, Math.round(input.discountPkr ?? 0)),
          deliverySlot: input.deliverySlot,
          paymentMethod: input.paymentMethod,
          subtotalPkr: Math.max(0, Math.round(input.subtotalPkr)),
          deliveryFeePkr: Math.max(0, Math.round(input.deliveryFeePkr)),
          totalPkr: Math.max(0, Math.round(input.totalPkr)),
        })
        .returning();

      const insertedItems = await tx
        .insert(orderItems)
        .values(
          input.items.map((item) => ({
            orderId: insertedOrder.id,
            productId: item.productId,
            productName: item.productName,
            productCategory: item.productCategory,
            variantId: item.variantId,
            variantLabel: item.variantLabel,
            variantSpec: item.variantSpec,
            unitPricePkr: Math.max(0, Math.round(item.unitPricePkr)),
            quantity: Math.max(1, Math.round(item.quantity)),
            cardMessage: item.cardMessage?.trim() || null,
          }))
        )
        .returning();

      return { order: insertedOrder, items: insertedItems };
    });

    return created;
  } catch (error) {
    console.error('Failed to persist order in database:', error);
    throw new Error('Unable to record your order right now.', {
      cause: error,
    });
  }
}

export async function getOrdersForUser(uid: string) {
  try {
    const rows = await db
      .select({
        order: orders,
      })
      .from(orders)
      .innerJoin(users, eq(orders.userId, users.id))
      .where(eq(users.uid, uid))
      .orderBy(desc(orders.createdAt))
      .limit(25);

    if (rows.length === 0) {
      return [];
    }

    const orderIds = rows.map((row) => row.order.id);
    const items = await db
      .select()
      .from(orderItems)
      .where(inArray(orderItems.orderId, orderIds));

    const itemsByOrderId = new Map<number, typeof items>();
    for (const item of items) {
      const list = itemsByOrderId.get(item.orderId) ?? [];
      list.push(item);
      itemsByOrderId.set(item.orderId, list);
    }

    return rows.map((row) => ({
      order: row.order,
      items: itemsByOrderId.get(row.order.id) ?? [],
    }));
  } catch (error) {
    console.error('Failed to fetch user orders:', error);
    throw new Error('Unable to load order history right now.', {
      cause: error,
    });
  }
}
