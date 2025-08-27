import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const status = searchParams.get('status');

    const skip = (page - 1) * limit;

    // Build where clause
    const where: any = {};
    if (userId) where.userId = userId;
    if (status) where.status = status;

    const [orders, total] = await Promise.all([
      db.order.findMany({
        where,
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              phone: true
            }
          },
          orderItems: {
            include: {
              product: {
                select: {
                  id: true,
                  name: true,
                  nameBn: true,
                  image: true
                }
              }
            }
          }
        },
        orderBy: {
          createdAt: 'desc'
        },
        skip,
        take: limit
      }),
      db.order.count({ where })
    ]);

    return NextResponse.json({
      success: true,
      data: orders,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json(
      { success: false, error: 'অর্ডার লোড করতে সমস্যা হয়েছে' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      userId,
      items,
      address,
      phone,
      payment,
      notes
    } = body;

    if (!userId || !items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { success: false, error: 'প্রয়োজনীয় তথ্য অনুপস্থিত' },
        { status: 400 }
      );
    }

    // Get user cart items or use provided items
    let orderItems: Array<{ productId: string; quantity: number; price: number }> = [];
    let subtotal = 0;
    let discount = 0;

    if (items[0].productId) {
      // Direct order from items
      for (const item of items) {
        const product = await db.product.findUnique({
          where: { id: item.productId, isActive: true }
        });

        if (!product) {
          return NextResponse.json(
            { success: false, error: `পণ্য পাওয়া যায়নি: ${item.productId}` },
            { status: 404 }
          );
        }

        if (product.stock < item.quantity) {
          return NextResponse.json(
            { success: false, error: `পর্যাপ্ত স্টক নেই: ${product.nameBn}` },
            { status: 400 }
          );
        }

        const itemPrice = product.price * item.quantity;
        const itemDiscount = product.originalPrice ? 
          (product.originalPrice - product.price) * item.quantity : 0;

        orderItems.push({
          productId: product.id,
          quantity: item.quantity,
          price: product.price
        });

        subtotal += itemPrice;
        discount += itemDiscount;
      }
    } else {
      // Order from cart
      const cartItems = await db.cartItem.findMany({
        where: { userId },
        include: {
          product: true
        }
      });

      if (cartItems.length === 0) {
        return NextResponse.json(
          { success: false, error: 'কার্ট খালি' },
          { status: 400 }
        );
      }

      for (const cartItem of cartItems) {
        if (cartItem.product.stock < cartItem.quantity) {
          return NextResponse.json(
            { success: false, error: `পর্যাপ্ত স্টক নেই: ${cartItem.product.nameBn}` },
            { status: 400 }
          );
        }

        const itemPrice = cartItem.product.price * cartItem.quantity;
        const itemDiscount = cartItem.product.originalPrice ? 
          (cartItem.product.originalPrice - cartItem.product.price) * cartItem.quantity : 0;

        orderItems.push({
          productId: cartItem.productId,
          quantity: cartItem.quantity,
          price: cartItem.product.price
        });

        subtotal += itemPrice;
        discount += itemDiscount;
      }

      // Clear cart after order
      await db.cartItem.deleteMany({
        where: { userId }
      });
    }

    // Calculate delivery fee
    const delivery = subtotal > 5000 ? 0 : 100;
    const total = subtotal + delivery;

    // Generate order number
    const orderNo = 'ORD-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2, 5).toUpperCase();

    // Create order
    const order = await db.order.create({
      data: {
        orderNo,
        userId,
        subtotal,
        discount,
        delivery,
        total,
        payment,
        address,
        phone,
        notes,
        orderItems: {
          createMany: {
            data: orderItems
          }
        }
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true
          }
        },
        orderItems: {
          include: {
            product: {
              select: {
                id: true,
                name: true,
                nameBn: true,
                image: true
              }
            }
          }
        }
      }
    });

    // Update product stock
    for (const orderItem of orderItems) {
      await db.product.update({
        where: { id: orderItem.productId },
        data: {
          stock: {
            decrement: orderItem.quantity
          }
        }
      });
    }

    return NextResponse.json({
      success: true,
      data: order,
      message: 'অর্ডার সফলভাবে তৈরি করা হয়েছে'
    });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json(
      { success: false, error: 'অর্ডার তৈরি করতে সমস্যা হয়েছে' },
      { status: 500 }
    );
  }
}