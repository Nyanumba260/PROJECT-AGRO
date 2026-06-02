import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import * as db from "./db";
import { TRPCError } from "@trpc/server";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  products: router({
    list: publicProcedure
      .input(z.object({
        category: z.string().optional(),
        search: z.string().optional(),
        farmerId: z.number().optional(),
      }).optional())
      .query(async ({ input }) => {
        return db.getProducts(input);
      }),

    getById: publicProcedure
      .input(z.number())
      .query(async ({ input }) => {
        const product = await db.getProductById(input);
        if (!product) throw new TRPCError({ code: "NOT_FOUND" });
        return product;
      }),

    getByFarmer: protectedProcedure
      .query(async ({ ctx }) => {
        if (ctx.user.role !== "farmer") throw new TRPCError({ code: "FORBIDDEN" });
        return db.getProducts({ farmerId: ctx.user.id });
      }),

    create: protectedProcedure
      .input(z.object({
        name: z.string().min(1),
        description: z.string(),
        category: z.string().min(1),
        price: z.string().regex(/^\d+(\.\d{2})?$/),
        quantity: z.number().int().positive(),
        unit: z.string().default("kg"),
        image: z.string().optional(),
        location: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user.role !== "farmer") throw new TRPCError({ code: "FORBIDDEN" });
        
        const result = await db.createProduct({
          farmerId: ctx.user.id,
          ...input,
          price: input.price as any,
        });
        return result;
      }),

    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().optional(),
        description: z.string().optional(),
        category: z.string().optional(),
        price: z.string().optional(),
        quantity: z.number().optional(),
        unit: z.string().optional(),
        image: z.string().optional(),
        location: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user.role !== "farmer") throw new TRPCError({ code: "FORBIDDEN" });
        
        const product = await db.getProductById(input.id);
        if (!product) throw new TRPCError({ code: "NOT_FOUND" });
        if (product.farmerId !== ctx.user.id) throw new TRPCError({ code: "FORBIDDEN" });

        const { id, ...updateData } = input;
        return db.updateProduct(id, updateData);
      }),

    delete: protectedProcedure
      .input(z.number())
      .mutation(async ({ input, ctx }) => {
        if (ctx.user.role !== "farmer") throw new TRPCError({ code: "FORBIDDEN" });
        
        const product = await db.getProductById(input);
        if (!product) throw new TRPCError({ code: "NOT_FOUND" });
        if (product.farmerId !== ctx.user.id) throw new TRPCError({ code: "FORBIDDEN" });

        return db.deleteProduct(input);
      }),
  }),

  orders: router({
    create: protectedProcedure
      .input(z.object({
        items: z.array(z.object({
          productId: z.number(),
          quantity: z.number().positive(),
          price: z.string(),
        })),
        deliveryLocation: z.string(),
        deliveryAddress: z.string(),
        notes: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user.role !== "buyer") throw new TRPCError({ code: "FORBIDDEN" });

        const deliveryCharge = await db.getDeliveryCharge(input.deliveryLocation);
        if (!deliveryCharge) throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid delivery location" });

        let subtotal = 0;
        for (const item of input.items) {
          subtotal += parseFloat(item.price) * item.quantity;
        }

        const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        const total = subtotal + parseFloat(deliveryCharge.charge.toString());

        const orderResult = await db.createOrder({
          buyerId: ctx.user.id,
          orderNumber,
          status: "pending",
          subtotal: subtotal.toString() as any,
          deliveryCharge: deliveryCharge.charge,
          total: total.toString() as any,
          deliveryLocation: input.deliveryLocation,
          deliveryAddress: input.deliveryAddress,
          notes: input.notes,
        });

        for (const item of input.items) {
          const product = await db.getProductById(item.productId);
          if (!product) throw new TRPCError({ code: "NOT_FOUND" });

          await db.createOrderItem({
            orderId: (orderResult as any).insertId || 0,
            productId: item.productId,
            farmerId: product.farmerId,
            quantity: item.quantity,
            price: item.price as any,
            subtotal: (parseFloat(item.price) * item.quantity).toString() as any,
          });
        }

        return { orderNumber, total };
      }),

    list: protectedProcedure
      .query(async ({ ctx }) => {
        if (ctx.user.role !== "buyer") throw new TRPCError({ code: "FORBIDDEN" });
        return db.getOrdersByBuyer(ctx.user.id);
      }),

    getById: protectedProcedure
      .input(z.number())
      .query(async ({ input, ctx }) => {
        const order = await db.getOrderById(input);
        if (!order) throw new TRPCError({ code: "NOT_FOUND" });
        if (order.buyerId !== ctx.user.id && ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
        
        const items = await db.getOrderItems(input);
        return { ...order, items };
      }),

    updateStatus: protectedProcedure
      .input(z.object({
        orderId: z.number(),
        status: z.enum(["pending", "confirmed", "shipped", "delivered", "cancelled"]),
      }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
        return db.updateOrderStatus(input.orderId, input.status);
      }),
  }),

  reviews: router({
    getByProduct: publicProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return db.getProductReviews(input);
      }),

    create: protectedProcedure
      .input(z.object({
        productId: z.number(),
        orderId: z.number(),
        rating: z.number().min(1).max(5),
        comment: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user.role !== "buyer") throw new TRPCError({ code: "FORBIDDEN" });

        const order = await db.getOrderById(input.orderId);
        if (!order || order.buyerId !== ctx.user.id) throw new TRPCError({ code: "FORBIDDEN" });

        const hasPurchased = await db.hasUserPurchasedProduct(ctx.user.id, input.orderId, input.productId);
        if (!hasPurchased) throw new TRPCError({ code: "FORBIDDEN", message: "You can only review products you have purchased" });

        const existing = await db.getReviewByProductAndBuyer(input.productId, ctx.user.id);
        if (existing) throw new TRPCError({ code: "BAD_REQUEST", message: "Review already exists" });

        return db.createReview({
          productId: input.productId,
          buyerId: ctx.user.id,
          orderId: input.orderId,
          rating: input.rating,
          comment: input.comment,
        });
      }),
  }),

  delivery: router({
    getCharges: publicProcedure
      .query(async () => {
        return db.getDeliveryCharges();
      }),

    getCharge: publicProcedure
      .input(z.string())
      .query(async ({ input }) => {
        return db.getDeliveryCharge(input);
      }),
  }),

  users: router({
    updateProfile: protectedProcedure
      .input(z.object({
        name: z.string().optional(),
        phone: z.string().optional(),
        location: z.string().optional(),
        farmName: z.string().optional(),
        profileImage: z.string().optional(),
        bio: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        return { success: true };
      }),

    getProfile: protectedProcedure
      .query(async ({ ctx }) => {
        return ctx.user;
      }),
  }),
});

export type AppRouter = typeof appRouter;
