
import { afterEach, beforeEach, describe, expect, it } from 'bun:test';
import { resetDB, createDB } from '../helpers';
import { db } from '../db';
import { productsTable, productCategoriesTable } from '../db/schema';
import { type GetProductsInput } from '../schema';
import { getProducts } from '../handlers/get_products';

describe('getProducts', () => {
  beforeEach(createDB);
  afterEach(resetDB);

  it('should return empty array when no products exist', async () => {
    const input: GetProductsInput = {
      language: 'en'
    };

    const result = await getProducts(input);
    expect(result).toEqual([]);
  });

  it('should return all products when no filters applied', async () => {
    // Create a product category first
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

    // Create test products
    await db.insert(productsTable)
      .values([
        {
          slug: 'product-1',
          name_id: 'Produk 1',
          name_en: 'Product 1',
          description_id: 'Deskripsi 1',
          description_en: 'Description 1',
          specifications_id: 'Spesifikasi 1',
          specifications_en: 'Specifications 1',
          price: '100.00',
          currency: 'IDR',
          category_id: categoryId,
          sort_order: 1
        },
        {
          slug: 'product-2',
          name_id: 'Produk 2',
          name_en: 'Product 2',
          description_id: 'Deskripsi 2',
          description_en: 'Description 2',
          specifications_id: 'Spesifikasi 2',
          specifications_en: 'Specifications 2',
          price: '200.00',
          currency: 'IDR',
          category_id: categoryId,
          sort_order: 2
        }
      ])
      .execute();

    const input: GetProductsInput = {
      language: 'en'
    };

    const result = await getProducts(input);

    expect(result).toHaveLength(2);
    expect(result[0].name_en).toEqual('Product 1');
    expect(result[0].price).toEqual(100);
    expect(typeof result[0].price).toBe('number');
    expect(result[1].name_en).toEqual('Product 2');
    expect(result[1].price).toEqual(200);
  });

  it('should filter products by category_id', async () => {
    // Create two product categories
    const category1Result = await db.insert(productCategoriesTable)
      .values({
        slug: 'category-1',
        name_id: 'Kategori 1',
        name_en: 'Category 1',
        sort_order: 1
      })
      .returning()
      .execute();

    const category2Result = await db.insert(productCategoriesTable)
      .values({
        slug: 'category-2',
        name_id: 'Kategori 2',
        name_en: 'Category 2',
        sort_order: 2
      })
      .returning()
      .execute();

    const category1Id = category1Result[0].id;
    const category2Id = category2Result[0].id;

    // Create products in different categories
    await db.insert(productsTable)
      .values([
        {
          slug: 'product-cat-1',
          name_id: 'Produk Kategori 1',
          name_en: 'Product Category 1',
          description_id: 'Deskripsi',
          description_en: 'Description',
          specifications_id: 'Spesifikasi',
          specifications_en: 'Specifications',
          category_id: category1Id,
          sort_order: 1
        },
        {
          slug: 'product-cat-2',
          name_id: 'Produk Kategori 2',
          name_en: 'Product Category 2',
          description_id: 'Deskripsi',
          description_en: 'Description',
          specifications_id: 'Spesifikasi',
          specifications_en: 'Specifications',
          category_id: category2Id,
          sort_order: 1
        }
      ])
      .execute();

    const input: GetProductsInput = {
      language: 'en',
      category_id: category1Id
    };

    const result = await getProducts(input);

    expect(result).toHaveLength(1);
    expect(result[0].name_en).toEqual('Product Category 1');
    expect(result[0].category_id).toEqual(category1Id);
  });

  it('should filter products by featured status', async () => {
    // Create a product category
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

    // Create featured and non-featured products
    await db.insert(productsTable)
      .values([
        {
          slug: 'featured-product',
          name_id: 'Produk Unggulan',
          name_en: 'Featured Product',
          description_id: 'Deskripsi',
          description_en: 'Description',
          specifications_id: 'Spesifikasi',
          specifications_en: 'Specifications',
          featured: true,
          category_id: categoryId,
          sort_order: 1
        },
        {
          slug: 'regular-product',
          name_id: 'Produk Biasa',
          name_en: 'Regular Product',
          description_id: 'Deskripsi',
          description_en: 'Description',
          specifications_id: 'Spesifikasi',
          specifications_en: 'Specifications',
          featured: false,
          category_id: categoryId,
          sort_order: 2
        }
      ])
      .execute();

    const input: GetProductsInput = {
      language: 'en',
      featured: true
    };

    const result = await getProducts(input);

    expect(result).toHaveLength(1);
    expect(result[0].name_en).toEqual('Featured Product');
    expect(result[0].featured).toBe(true);
  });

  it('should filter products by is_ready_to_install status', async () => {
    // Create a product category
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

    // Create ready-to-install and custom products
    await db.insert(productsTable)
      .values([
        {
          slug: 'ready-product',
          name_id: 'Produk Siap Pasang',
          name_en: 'Ready Product',
          description_id: 'Deskripsi',
          description_en: 'Description',
          specifications_id: 'Spesifikasi',
          specifications_en: 'Specifications',
          is_ready_to_install: true,
          category_id: categoryId,
          sort_order: 1
        },
        {
          slug: 'custom-product',
          name_id: 'Produk Custom',
          name_en: 'Custom Product',
          description_id: 'Deskripsi',
          description_en: 'Description',
          specifications_id: 'Spesifikasi',
          specifications_en: 'Specifications',
          is_ready_to_install: false,
          category_id: categoryId,
          sort_order: 2
        }
      ])
      .execute();

    const input: GetProductsInput = {
      language: 'en',
      is_ready_to_install: true
    };

    const result = await getProducts(input);

    expect(result).toHaveLength(1);
    expect(result[0].name_en).toEqual('Ready Product');
    expect(result[0].is_ready_to_install).toBe(true);
  });

  it('should apply pagination with limit and offset', async () => {
    // Create a product category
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

    // Create 5 test products
    const products = Array.from({ length: 5 }, (_, i) => ({
      slug: `product-${i + 1}`,
      name_id: `Produk ${i + 1}`,
      name_en: `Product ${i + 1}`,
      description_id: 'Deskripsi',
      description_en: 'Description',
      specifications_id: 'Spesifikasi',
      specifications_en: 'Specifications',
      category_id: categoryId,
      sort_order: i + 1
    }));

    await db.insert(productsTable).values(products).execute();

    const input: GetProductsInput = {
      language: 'en',
      limit: 2,
      offset: 1
    };

    const result = await getProducts(input);

    expect(result).toHaveLength(2);
    expect(result[0].name_en).toEqual('Product 2');
    expect(result[1].name_en).toEqual('Product 3');
  });

  it('should combine multiple filters', async () => {
    // Create product categories
    const category1Result = await db.insert(productCategoriesTable)
      .values({
        slug: 'category-1',
        name_id: 'Kategori 1',
        name_en: 'Category 1',
        sort_order: 1
      })
      .returning()
      .execute();

    const category2Result = await db.insert(productCategoriesTable)
      .values({
        slug: 'category-2',
        name_id: 'Kategori 2',
        name_en: 'Category 2',
        sort_order: 2
      })
      .returning()
      .execute();

    const category1Id = category1Result[0].id;
    const category2Id = category2Result[0].id;

    // Create various products
    await db.insert(productsTable)
      .values([
        {
          slug: 'featured-ready-cat1',
          name_id: 'Produk Target',
          name_en: 'Target Product',
          description_id: 'Deskripsi',
          description_en: 'Description',
          specifications_id: 'Spesifikasi',
          specifications_en: 'Specifications',
          featured: true,
          is_ready_to_install: true,
          category_id: category1Id,
          sort_order: 1
        },
        {
          slug: 'featured-custom-cat1',
          name_id: 'Produk Lain',
          name_en: 'Other Product',
          description_id: 'Deskripsi',
          description_en: 'Description',
          specifications_id: 'Spesifikasi',
          specifications_en: 'Specifications',
          featured: true,
          is_ready_to_install: false,
          category_id: category1Id,
          sort_order: 2
        },
        {
          slug: 'regular-ready-cat2',
          name_id: 'Produk Kategori 2',
          name_en: 'Category 2 Product',
          description_id: 'Deskripsi',
          description_en: 'Description',
          specifications_id: 'Spesifikasi',
          specifications_en: 'Specifications',
          featured: false,
          is_ready_to_install: true,
          category_id: category2Id,
          sort_order: 1
        }
      ])
      .execute();

    const input: GetProductsInput = {
      language: 'en',
      category_id: category1Id,
      featured: true,
      is_ready_to_install: true
    };

    const result = await getProducts(input);

    expect(result).toHaveLength(1);
    expect(result[0].name_en).toEqual('Target Product');
    expect(result[0].featured).toBe(true);
    expect(result[0].is_ready_to_install).toBe(true);
    expect(result[0].category_id).toEqual(category1Id);
  });

  it('should handle price range fields correctly', async () => {
    // Create a product category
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

    // Create product with price range
    await db.insert(productsTable)
      .values({
        slug: 'range-product',
        name_id: 'Produk Range',
        name_en: 'Range Product',
        description_id: 'Deskripsi',
        description_en: 'Description',
        specifications_id: 'Spesifikasi',
        specifications_en: 'Specifications',
        price_range_min: '100.50',
        price_range_max: '500.75',
        category_id: categoryId,
        sort_order: 1
      })
      .execute();

    const input: GetProductsInput = {
      language: 'en'
    };

    const result = await getProducts(input);

    expect(result).toHaveLength(1);
    expect(result[0].price_range_min).toEqual(100.5);
    expect(result[0].price_range_max).toEqual(500.75);
    expect(typeof result[0].price_range_min).toBe('number');
    expect(typeof result[0].price_range_max).toBe('number');
  });

  it('should order products by sort_order', async () => {
    // Create a product category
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

    // Create products with different sort orders
    await db.insert(productsTable)
      .values([
        {
          slug: 'product-3',
          name_id: 'Produk 3',
          name_en: 'Product 3',
          description_id: 'Deskripsi',
          description_en: 'Description',
          specifications_id: 'Spesifikasi',
          specifications_en: 'Specifications',
          category_id: categoryId,
          sort_order: 3
        },
        {
          slug: 'product-1',
          name_id: 'Produk 1',
          name_en: 'Product 1',
          description_id: 'Deskripsi',
          description_en: 'Description',
          specifications_id: 'Spesifikasi',
          specifications_en: 'Specifications',
          category_id: categoryId,
          sort_order: 1
        },
        {
          slug: 'product-2',
          name_id: 'Produk 2',
          name_en: 'Product 2',
          description_id: 'Deskripsi',
          description_en: 'Description',
          specifications_id: 'Spesifikasi',
          specifications_en: 'Specifications',
          category_id: categoryId,
          sort_order: 2
        }
      ])
      .execute();

    const input: GetProductsInput = {
      language: 'en'
    };

    const result = await getProducts(input);

    expect(result).toHaveLength(3);
    expect(result[0].name_en).toEqual('Product 1');
    expect(result[1].name_en).toEqual('Product 2');
    expect(result[2].name_en).toEqual('Product 3');
  });
});
