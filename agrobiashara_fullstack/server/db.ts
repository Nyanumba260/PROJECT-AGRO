import { eq, and, desc, gte, lte, like, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, products, orders, orderItems, reviews, deliveryCharges } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod", "phone", "location", "farmName", "profileImage", "bio"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Product queries
export async function getProducts(filters?: { category?: string; search?: string; farmerId?: number; minPrice?: number; maxPrice?: number }) {
  const db = await getDb();
  if (!db) return [];

  const conditions = [eq(products.isActive, true)];

  if (filters?.category) {
    conditions.push(eq(products.category, filters.category));
  }
  if (filters?.search) {
    conditions.push(like(products.name, `%${filters.search}%`));
  }
  if (filters?.farmerId) {
    conditions.push(eq(products.farmerId, filters.farmerId));
  }

  const query = db.select().from(products).where(and(...conditions)).orderBy(desc(products.createdAt));
  return query;
}

export async function getProductById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(products).where(eq(products.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createProduct(data: typeof products.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(products).values(data);
  return result;
}

export async function updateProduct(id: number, data: Partial<typeof products.$inferInsert>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(products).set(data).where(eq(products.id, id));
}

export async function deleteProduct(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.delete(products).where(eq(products.id, id));
}

// Order queries
export async function createOrder(data: typeof orders.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(orders).values(data);
  return result;
}

export async function getOrdersByBuyer(buyerId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(orders).where(eq(orders.buyerId, buyerId)).orderBy(desc(orders.createdAt));
}

export async function getOrderById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(orders).where(eq(orders.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateOrderStatus(id: number, status: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(orders).set({ status: status as any }).where(eq(orders.id, id));
}

// Order items queries
export async function getOrderItems(orderId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(orderItems).where(eq(orderItems.orderId, orderId));
}

export async function createOrderItem(data: typeof orderItems.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(orderItems).values(data);
}

// Review queries
export async function getProductReviews(productId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(reviews).where(eq(reviews.productId, productId)).orderBy(desc(reviews.createdAt));
}

export async function createReview(data: typeof reviews.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(reviews).values(data);
}

export async function getReviewByProductAndBuyer(productId: number, buyerId: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(reviews).where(and(eq(reviews.productId, productId), eq(reviews.buyerId, buyerId))).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function hasUserPurchasedProduct(buyerId: number, orderId: number, productId: number) {
  const db = await getDb();
  if (!db) return false;
  const result = await db.select().from(orderItems).where(and(eq(orderItems.orderId, orderId), eq(orderItems.productId, productId))).limit(1);
  return result.length > 0;
}

// Delivery charges
export async function getDeliveryCharges() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(deliveryCharges).orderBy(deliveryCharges.location);
}

export async function getDeliveryCharge(location: string) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(deliveryCharges).where(eq(deliveryCharges.location, location)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function initializeDeliveryCharges() {
  const db = await getDb();
  if (!db) return;

  const charges = [
    { location: "Nairobi", charge: "300.00" },
    { location: "Kiambu", charge: "400.00" },
    { location: "Nakuru", charge: "600.00" },
    { location: "Kisumu", charge: "800.00" },
    { location: "Mombasa", charge: "900.00" },
    { location: "Kericho", charge: "700.00" },
    { location: "Eldoret", charge: "750.00" },
    { location: "Machakos", charge: "500.00" },
    { location: "Nyeri", charge: "550.00" },
    { location: "Thika", charge: "350.00" },
    { location: "Naivasha", charge: "550.00" },
    { location: "Meru", charge: "850.00" },
    { location: "Kakamega", charge: "900.00" },
    { location: "Other Locations", charge: "1000.00" },
  ];

  for (const charge of charges) {
    try {
      await db.insert(deliveryCharges).values(charge as any).onDuplicateKeyUpdate({
        set: { charge: sql`VALUES(charge)` },
      });
    } catch (error) {
      console.warn(`Failed to insert delivery charge for ${charge.location}:`, error);
    }
  }
}
