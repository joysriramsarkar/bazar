import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const params = await context.params;
    const body = await request.json();
    const { quantity } = body;

    if (quantity === undefined || quantity < 1) {
      return NextResponse.json(
        { success: false, error: 'বৈধ পরিমাণ প্রয়োজন' },
        { status: 400 }
      );
    }

    // Check if cart item exists
    const existingCartItem = await db.cartItem.findUnique({
      where: { id: params.id },
      include: {
        product: true
      }
    });

    if (!existingCartItem) {
      return NextResponse.json(
        { success: false, error: 'কার্ট আইটেম পাওয়া যায়নি' },
        { status: 404 }
      );
    }

    // Check if product is in stock
    if (existingCartItem.product.stock < quantity) {
      return NextResponse.json(
        { success: false, error: 'পর্যাপ্ত স্টক নেই' },
        { status: 400 }
      );
    }

    const cartItem = await db.cartItem.update({
      where: { id: params.id },
      data: { quantity },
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

    return NextResponse.json({
      success: true,
      data: cartItem,
      message: 'কার্ট আইটেম আপডেট করা হয়েছে'
    });
  } catch (error) {
    console.error('Error updating cart item:', error);
    return NextResponse.json(
      { success: false, error: 'কার্ট আইটেম আপডেট করতে সমস্যা হয়েছে' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const params = await context.params;
    
    // Check if cart item exists
    const existingCartItem = await db.cartItem.findUnique({
      where: { id: params.id }
    });

    if (!existingCartItem) {
      return NextResponse.json(
        { success: false, error: 'কার্ট আইটেম পাওয়া যায়নি' },
        { status: 404 }
      );
    }

    await db.cartItem.delete({
      where: { id: params.id }
    });

    return NextResponse.json({
      success: true,
      message: 'কার্ট আইটেম মুছে ফেলা হয়েছে'
    });
  } catch (error) {
    console.error('Error deleting cart item:', error);
    return NextResponse.json(
      { success: false, error: 'কার্ট আইটেম মুছে ফেলতে সমস্যা হয়েছে' },
      { status: 500 }
    );
  }
}