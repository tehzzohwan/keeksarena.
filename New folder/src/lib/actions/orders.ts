"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { stripe } from "@/lib/stripe";
import { generateTrackingNumber } from "@/lib/utils";
import type { CartItem, CheckoutFormData } from "@/types";
import { revalidatePath } from "next/cache";

async function requireAdmin() {
  const session = await auth();
  if (!session || session.user.role !== "ADMIN") throw new Error("Unauthorized");
  return session;
}

export async function createCheckoutSession(
  cartItems: CartItem[],
  customerData: CheckoutFormData
) {
  if (!cartItems.length) throw new Error("Cart is empty");

  const productIds = cartItems.map((i) => i.productId);
  const products = await prisma.product.findMany({
    where: { id: { in: productIds }, isActive: true },
  });

  // Build Stripe line items from verified product prices (not cart prices)
  const lineItems = cartItems.map((cartItem) => {
    const product = products.find((p) => p.id === cartItem.productId);
    if (!product) throw new Error(`Product ${cartItem.productId} not found`);

    return {
      price_data: {
        currency: "usd",
        product_data: {
          name: product.name,
          metadata: {
            productId: product.id,
            supplierPrice: product.supplierPrice.toString(),
          },
        },
        unit_amount: product.retailPrice,
      },
      quantity: cartItem.quantity,
    };
  });

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: lineItems,
    mode: "payment",
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/cart`,
    customer_email: customerData.email,
    metadata: {
      customerName: customerData.name,
      shippingLine1: customerData.line1,
      shippingLine2: customerData.line2 ?? "",
      shippingCity: customerData.city,
      shippingState: customerData.state,
      shippingZip: customerData.zip,
      shippingCountry: customerData.country,
      cartItems: JSON.stringify(
        cartItems.map((i) => ({
          productId: i.productId,
          quantity: i.quantity,
        }))
      ),
    },
    shipping_address_collection: { allowed_countries: ["US", "CA", "GB", "AU"] },
  });

  return { url: session.url! };
}

export async function fulfillOrder(stripeSessionId: string) {
  const session = await stripe.checkout.sessions.retrieve(stripeSessionId, {
    expand: ["line_items.data.price.product"],
  });

  if (session.payment_status !== "paid") {
    throw new Error("Payment not confirmed");
  }

  const existing = await prisma.order.findUnique({
    where: { stripeSessionId },
  });
  if (existing) return existing;

  const metadata = session.metadata!;
  const cartItems: { productId: string; quantity: number }[] = JSON.parse(
    metadata.cartItems
  );

  const products = await prisma.product.findMany({
    where: { id: { in: cartItems.map((i) => i.productId) } },
  });

  // Calculate financials
  let totalRetail = 0;
  let totalSupplier = 0;

  const orderItems = cartItems.map((cartItem) => {
    const product = products.find((p) => p.id === cartItem.productId)!;
    const itemRetail = product.retailPrice * cartItem.quantity;
    const itemSupplier = product.supplierPrice * cartItem.quantity;
    totalRetail += itemRetail;
    totalSupplier += itemSupplier;

    return {
      productId: product.id,
      productName: product.name,
      quantity: cartItem.quantity,
      retailPrice: product.retailPrice,
      supplierPrice: product.supplierPrice,
      profit: product.retailPrice - product.supplierPrice,
    };
  });

  const totalProfit = totalRetail - totalSupplier;
  const trackingNumber = generateTrackingNumber();

  // Get auth session for user link (optional)
  const authSession = await auth().catch(() => null);

  const order = await prisma.order.create({
    data: {
      stripeSessionId,
      stripePaid: true,
      status: "PROCESSING",
      customerEmail: metadata.customerName
        ? session.customer_email!
        : "unknown@email.com",
      customerName: metadata.customerName,
      totalRetail,
      totalSupplier,
      totalProfit,
      shippingName: metadata.customerName,
      shippingLine1: metadata.shippingLine1,
      shippingLine2: metadata.shippingLine2 || null,
      shippingCity: metadata.shippingCity,
      shippingState: metadata.shippingState,
      shippingZip: metadata.shippingZip,
      shippingCountry: metadata.shippingCountry,
      trackingNumber,
      ...(authSession?.user?.id && { userId: authSession.user.id }),
      items: { create: orderItems },
      supplierOrder: {
        create: {
          supplierName: products[0]?.supplierName ?? "Unknown Supplier",
          status: "SENT",
          sentAt: new Date(),
          trackingNumber,
          notes: `Mock supplier order — ${cartItems.length} item(s)`,
        },
      },
    },
    include: { items: true, supplierOrder: true },
  });

  // Simulate supplier notification
  console.log(`\n🚚 SUPPLIER ORDER TRIGGERED`);
  console.log(`Order ID: ${order.id}`);
  console.log(`Tracking: ${trackingNumber}`);
  console.log(
    `Items: ${orderItems.map((i) => `${i.productName} x${i.quantity}`).join(", ")}`
  );
  console.log(`Supplier Cost: $${(totalSupplier / 100).toFixed(2)}`);
  console.log(`Our Profit: $${(totalProfit / 100).toFixed(2)}\n`);

  return order;
}

export async function getOrders(options?: { userId?: string }) {
  await requireAdmin();
  return prisma.order.findMany({
    where: options?.userId ? { userId: options.userId } : undefined,
    include: { items: true, supplierOrder: true, user: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getMyOrders() {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  return prisma.order.findMany({
    where: { userId: session.user.id },
    include: { items: { include: { product: true } }, supplierOrder: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getOrderByTracking(trackingNumber: string) {
  return prisma.order.findFirst({
    where: { trackingNumber },
    include: { items: true, supplierOrder: true },
  });
}

export async function updateOrderStatus(
  orderId: string,
  status: string
) {
  await requireAdmin();
  const order = await prisma.order.update({
    where: { id: orderId },
    data: { status: status as never },
  });
  revalidatePath("/admin/orders");
  return order;
}

export async function getProfitReport() {
  await requireAdmin();
  const orders = await prisma.order.findMany({
    where: { stripePaid: true },
    select: { totalRetail: true, totalSupplier: true, totalProfit: true },
  });

  const totalRevenue = orders.reduce((s, o) => s + o.totalRetail, 0);
  const totalSupplierCost = orders.reduce((s, o) => s + o.totalSupplier, 0);
  const totalProfit = orders.reduce((s, o) => s + o.totalProfit, 0);

  return {
    totalRevenue,
    totalSupplierCost,
    totalProfit,
    orderCount: orders.length,
    avgOrderValue: orders.length ? Math.round(totalRevenue / orders.length) : 0,
    profitMargin: totalRevenue ? Math.round((totalProfit / totalRevenue) * 100) : 0,
  };
}
