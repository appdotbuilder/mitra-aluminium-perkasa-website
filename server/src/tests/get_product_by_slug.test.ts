
import { afterEach, beforeEach, describe, expect, it } from 'bun:test';
import { resetDB, createDB } from '../helpers';
import { db } from '../db';
import { productsTable, productCategoriesTable, productImagesTable } from '../db/schema';
import { type GetProductBySlugInput } from '../schema';
import { getProductBySlug } from '../handlers/get_product_by_slug';

describe('getProductBySlug', () => {
  beforeEach(createDB);
  afterEach(resetDB);

  it('should return product by slug with localized content', async () => {
    // Create category first
    const categoryResult = await db.insert(productCategoriesTable)
      .values({
        slug: 'test-category',
        name_id: 'Kategori Test',
        name_en: 'Test Category',
        description_id: 'Deskripsi kategori test',
        description_en: 'Test category description',
        sort_order: 1
      })
      .returning()
      .execute();

    const categoryId = categoryResult[0].id;

    // Create product
    await db.insert(productsTable)
      .values({
        slug: 'test-product',
        name_id: 'Produk Test',
        name_en: 'Test Product',
        description_id: 'Deskripsi produk test',
        description_en: 'Test product description',
        specifications_id: 'Spesifikasi produk test',
        specifications_en: 'Test product specifications',
        price: '199.99',
        price_range_min: '150.00',
        price_range_max: '250.00',
        currency: 'IDR',
        is_ready_to_install: true,
        is_custom_only: false,
        featured: true,
        category_id: categoryId,
        sort_order: 1
      })
      .execute();

    const input: GetProductBySlugInput = {
      slug: 'test-product',
      language: 'en'
    };

    const result = await getProductBySlug(input);

    expect(result).not.toBeNull();
    expect(result!.slug).toEqual('test-product');
    expect(result!.name_id).toEqual('Produk Test');
    expect(result!.name_en).toEqual('Test Product');
    expect(result!.description_id).toEqual('Deskripsi produk test');
    expect(result!.description_en).toEqual('Test product description');
    expect(result!.specifications_id).toEqual('Spesifikasi produk test');
    expect(result!.specifications_en).toEqual('Test product specifications');
    expect(typeof result!.price).toBe('number');
    expect(result!.price).toEqual(199.99);
    expect(typeof result!.price_range_min).toBe('number');
    expect(result!.price_range_min).toEqual(150.00);
    expect(typeof result!.price_range_max).toBe('number');
    expect(result!.price_range_max).toEqual(250.00);
    expect(result!.currency).toEqual('IDR');
    expect(result!.is_ready_to_install).toBe(true);
    expect(result!.is_custom_only).toBe(false);
    expect(result!.featured).toBe(true);
    expect(result!.category_id).toEqual(categoryId);
    expect(result!.sort_order).toEqual(1);
    expect(result!.created_at).toBeInstanceOf(Date);
    expect(result!.updated_at).toBeInstanceOf(Date);
  });

  it('should return product with null numeric fields', async () => {
    // Create category first
    const categoryResult = await db.insert(productCategoriesTable)
      .values({
        slug: 'test-category',
        name_id: 'Kategori Test',
        name_en: 'Test Category',
        sort_order: 1
      })
      .returning()
      .execute();

    const categoryId = categoryResult[0].id;

    // Create product with null price fields
    await db.insert(productsTable)
      .values({
        slug: 'no-price-product',
        name_id: 'Produk Tanpa Harga',
        name_en: 'No Price Product',
        description_id: 'Produk tanpa harga',
        description_en: 'Product without price',
        specifications_id: 'Spesifikasi basic',
        specifications_en: 'Basic specifications',
        price: null,
        price_range_min: null,
        price_range_max: null,
        currency: 'IDR',
        category_id: categoryId,
        sort_order: 1
      })
      .execute();

    const input: GetProductBySlugInput = {
      slug: 'no-price-product',
      language: 'id'
    };

    const result = await getProductBySlug(input);

    expect(result).not.toBeNull();
    expect(result!.price).toBeNull();
    expect(result!.price_range_min).toBeNull();
    expect(result!.price_range_max).toBeNull();
    expect(result!.name_id).toEqual('Produk Tanpa Harga');
    expect(result!.name_en).toEqual('No Price Product');
  });

  it('should return null when product not found', async () => {
    const input: GetProductBySlugInput = {
      slug: 'non-existent-product',
      language: 'en'
    };

    const result = await getProductBySlug(input);

    expect(result).toBeNull();
  });

  it('should work with Indonesian language parameter', async () => {
    // Create category first
    const categoryResult = await db.insert(productCategoriesTable)
      .values({
        slug: 'elektronik',
        name_id: 'Elektronik',
        name_en: 'Electronics',
        sort_order: 1
      })
      .returning()
      .execute();

    const categoryId = categoryResult[0].id;

    // Create product with Indonesian content
    await db.insert(productsTable)
      .values({
        slug: 'produk-indonesia',
        name_id: 'Lampu LED Premium',
        name_en: 'Premium LED Light',
        description_id: 'Lampu LED berkualitas tinggi dengan teknologi terdepan',
        description_en: 'High quality LED light with cutting-edge technology',
        specifications_id: 'Daya: 10W, Voltase: 220V, Garansi: 2 tahun',
        specifications_en: 'Power: 10W, Voltage: 220V, Warranty: 2 years',
        price: '85000.00',
        currency: 'IDR',
        featured: false,
        category_id: categoryId,
        sort_order: 5
      })
      .execute();

    const input: GetProductBySlugInput = {
      slug: 'produk-indonesia',
      language: 'id'
    };

    const result = await getProductBySlug(input);

    expect(result).not.toBeNull();
    expect(result!.slug).toEqual('produk-indonesia');
    expect(result!.name_id).toEqual('Lampu LED Premium');
    expect(result!.name_en).toEqual('Premium LED Light');
    expect(result!.description_id).toEqual('Lampu LED berkualitas tinggi dengan teknologi terdepan');
    expect(result!.specifications_id).toEqual('Daya: 10W, Voltase: 220V, Garansi: 2 tahun');
    expect(typeof result!.price).toBe('number');
    expect(result!.price).toEqual(85000.00);
    expect(result!.currency).toEqual('IDR');
    expect(result!.featured).toBe(false);
    expect(result!.sort_order).toEqual(5);
  });
});
