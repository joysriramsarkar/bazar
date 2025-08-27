import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const categories = await db.category.findMany({
      include: {
        _count: {
          select: {
            products: {
              where: {
                isActive: true
              }
            }
          }
        }
      },
      orderBy: {
        name: 'asc'
      }
    });

    return NextResponse.json({
      success: true,
      data: categories
    });
  } catch (error) {
    console.error('Error fetching categories:', error);
    return NextResponse.json(
      { success: false, error: 'বিভাগ লোড করতে সমস্যা হয়েছে' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, nameBn, description, image } = body;

    // Validate required fields
    if (!name || !nameBn) {
      return NextResponse.json(
        { success: false, error: 'প্রয়োজনীয় তথ্য অনুপস্থিত' },
        { status: 400 }
      );
    }

    const category = await db.category.create({
      data: {
        name,
        nameBn,
        description,
        image
      }
    });

    return NextResponse.json({
      success: true,
      data: category,
      message: 'বিভাগ সফলভাবে তৈরি করা হয়েছে'
    });
  } catch (error) {
    console.error('Error creating category:', error);
    return NextResponse.json(
      { success: false, error: 'বিভাগ তৈরি করতে সমস্যা হয়েছে' },
      { status: 500 }
    );
  }
}