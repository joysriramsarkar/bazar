import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const sortBy = searchParams.get('sortBy') || 'createdAt';
    const sortOrder = searchParams.get('sortOrder') || 'desc';

    const skip = (page - 1) * limit;

    // Build where clause
    const where: any = {
      isActive: true
    };

    if (category && category !== 'সব') {
      where.category = {
        nameBn: category
      };
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { nameBn: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { descriptionBn: { contains: search, mode: 'insensitive' } },
        { brand: { contains: search, mode: 'insensitive' } }
      ];
    }

    // Build order by clause
    const orderBy: any = {};
    orderBy[sortBy] = sortOrder;

    const [products, total] = await Promise.all([
      db.product.findMany({
        where,
        include: {
          category: {
            select: {
              id: true,
              name: true,
              nameBn: true
            }
          }
        },
        orderBy,
        skip,
        take: limit
      }),
      db.product.count({ where })
    ]);

    return NextResponse.json({
      success: true,
      data: products,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { success: false, error: 'পণ্য লোড করতে সমস্যা হয়েছে' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      nameBn,
      description,
      descriptionBn,
      price,
      originalPrice,
      sku,
      stock,
      categoryId,
      image,
      images,
      brand,
      tags
    } = body;

    // Validate required fields
    if (!name || !nameBn || !price || !categoryId || !sku) {
      return NextResponse.json(
        { success: false, error: 'প্রয়োজনীয় তথ্য অনুপস্থিত' },
        { status: 400 }
      );
    }

    // Check if SKU already exists
    const existingProduct = await db.product.findUnique({
      where: { sku }
    });

    if (existingProduct) {
      return NextResponse.json(
        { success: false, error: 'এই SKU দিয়ে ইতিমধ্যে একটি পণ্য রয়েছে' },
        { status: 400 }
      );
    }

    // Check if category exists
    const category = await db.category.findUnique({
      where: { id: categoryId }
    });

    if (!category) {
      return NextResponse.json(
        { success: false, error: 'বিভাগ পাওয়া যায়নি' },
        { status: 404 }
      );
    }

    const product = await db.product.create({
      data: {
        name,
        nameBn,
        description,
        descriptionBn,
        price: parseFloat(price),
        originalPrice: originalPrice ? parseFloat(originalPrice) : null,
        sku,
        stock: parseInt(stock) || 0,
        categoryId,
        image,
        images: images ? JSON.stringify(images) : null,
        brand,
        tags: tags ? JSON.stringify(tags) : null
      },
      include: {
        category: {
          select: {
            id: true,
            name: true,
            nameBn: true
          }
        }
      }
    });

    return NextResponse.json({
      success: true,
      data: product,
      message: 'পণ্য সফলভাবে তৈরি করা হয়েছে'
    });
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json(
      { success: false, error: 'পণ্য তৈরি করতে সমস্যা হয়েছে' },
      { status: 500 }
    );
  }
}