import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'ইউজার ID প্রয়োজন' },
        { status: 400 }
      );
    }

    const cartItems = await db.cartItem.findMany({
      where: { userId },
      include: {
        product: {
          select: {
            id: true,
            name: true,
            nameBn: true,
            price: true,
            originalPrice: true,
            image: true,
            stock: true,
            category: {
              select: {
                id: true,
                name: true,
                nameBn: true
              }
            }
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    // Calculate totals
    const subtotal = cartItems.reduce((sum, item) => {
      return sum + (item.product.price * item.quantity);
    }, 0);

    const discount = cartItems.reduce((sum, item) => {
      if (item.product.originalPrice) {
        return sum + ((item.product.originalPrice - item.product.price) * item.quantity);
      }
      return sum;
    }, 0);

    const total = subtotal;

    return NextResponse.json({
      success: true,
      data: {
        items: cartItems,
        summary: {
          subtotal,
          discount,
          total,
          itemCount: cartItems.reduce((sum, item) => sum + item.quantity, 0)
        }
      }
    });
  } catch (error) {
    console.error('Error fetching cart:', error);
    return NextResponse.json(
      { success: false, error: 'কার্ট লোড করতে সমস্যা হয়েছে' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, productId, quantity = 1 } = body;

    if (!userId || !productId) {
      return NextResponse.json(
        { success: false, error: 'ইউজার ID এবং পণ্য ID প্রয়োজন' },
        { status: 400 }
      );
    }

    // Check if product exists and is active
    const product = await db.product.findUnique({
      where: { id: productId, isActive: true }
    });

    if (!product) {
      return NextResponse.json(
        { success: false, error: 'পণ্য পাওয়া যায়নি বা নিষ্ক্রিয়' },
        { status: 404 }
      );
    }

    // Check if product is in stock
    if (product.stock < quantity) {
      return NextResponse.json(
        { success: false, error: 'পর্যাপ্ত স্টক নেই' },
        { status: 400 }
      );
    }

    // Check if item already exists in cart
    const existingCartItem = await db.cartItem.findUnique({
      where: {
        userId_productId: {
          userId,
          productId
        }
      }
    });

    let cartItem;

    if (existingCartItem) {
      // Update quantity
      const newQuantity = existingCartItem.quantity + quantity;
      
      if (newQuantity > product.stock) {
        return NextResponse.json(
          { success: false, error: 'পর্যাপ্ত স্টক নেই' },
          { status: 400 }
        );
      }

      cartItem = await db.cartItem.update({
        where: { id: existingCartItem.id },
        data: { quantity: newQuantity },
        include: {
          product: {
            select: {
              id: true,
              name: true,
              nameBn: true,
              price: true,
              originalPrice: true,
              image: true,
              stock: true
            }
          }
        }
      });
    } else {
      // Create new cart item
      cartItem = await db.cartItem.create({
        data: {
          userId,
          productId,
          quantity
        },
        include: {
          product: {
            select: {
              id: true,
              name: true,
              nameBn: true,
              price: true,
              originalPrice: true,
              image: true,
              stock: true
            }
          }
        }
      });
    }

    return NextResponse.json({
      success: true,
      data: cartItem,
      message: 'কার্টে যোগ করা হয়েছে'
    });
  } catch (error) {
    console.error('Error adding to cart:', error);
    return NextResponse.json(
      { success: false, error: 'কার্টে যোগ করতে সমস্যা হয়েছে' },
      { status: 500 }
    );
  }
}