
import { afterEach, beforeEach, describe, expect, it } from 'bun:test';
import { resetDB, createDB } from '../helpers';
import { db } from '../db';
import { productCategoriesTable } from '../db/schema';
import { getProductCategories } from '../handlers/get_product_categories';

describe('getProductCategories', () => {
  beforeEach(createDB);
  afterEach(resetDB);

  it('should return empty array when no categories exist', async () => {
    const result = await getProductCategories('en');
    expect(result).toEqual([]);
  });

  it('should fetch all product categories with proper structure', async () => {
    // Insert test categories
    await db.insert(productCategoriesTable)
      .values([
        {
          slug: 'solar-panels',
          name_id: 'Panel Surya',
          name_en: 'Solar Panels',
          description_id: 'Deskripsi panel surya',
          description_en: 'Solar panels description',
          sort_order: 2
        },
        {
          slug: 'inverters',
          name_id: 'Inverter',
          name_en: 'Inverters',
          description_id: 'Deskripsi inverter',
          description_en: 'Inverters description',
          sort_order: 1
        }
      ])
      .execute();

    const result = await getProductCategories('en');

    expect(result).toHaveLength(2);
    
    // Check basic structure
    result.forEach(category => {
      expect(category.id).toBeDefined();
      expect(category.slug).toBeDefined();
      expect(category.name_id).toBeDefined();
      expect(category.name_en).toBeDefined();
      expect(category.sort_order).toBeDefined();
      expect(category.created_at).toBeInstanceOf(Date);
    });

    // Check localized content is present
    expect(result[0].name_id).toEqual('Inverter');
    expect(result[0].name_en).toEqual('Inverters');
    expect(result[1].name_id).toEqual('Panel Surya');
    expect(result[1].name_en).toEqual('Solar Panels');
  });

  it('should return categories ordered by sort_order', async () => {
    // Insert categories with different sort orders
    await db.insert(productCategoriesTable)
      .values([
        {
          slug: 'category-3',
          name_id: 'Kategori 3',
          name_en: 'Category 3',
          sort_order: 30
        },
        {
          slug: 'category-1',
          name_id: 'Kategori 1',
          name_en: 'Category 1',
          sort_order: 10
        },
        {
          slug: 'category-2',
          name_id: 'Kategori 2',
          name_en: 'Category 2',
          sort_order: 20
        }
      ])
      .execute();

    const result = await getProductCategories('id');

    expect(result).toHaveLength(3);
    expect(result[0].sort_order).toEqual(10);
    expect(result[1].sort_order).toEqual(20);
    expect(result[2].sort_order).toEqual(30);
    expect(result[0].name_en).toEqual('Category 1');
    expect(result[1].name_en).toEqual('Category 2');
    expect(result[2].name_en).toEqual('Category 3');
  });

  it('should handle categories with null descriptions', async () => {
    await db.insert(productCategoriesTable)
      .values({
        slug: 'test-category',
        name_id: 'Kategori Test',
        name_en: 'Test Category',
        description_id: null,
        description_en: null,
        sort_order: 1
      })
      .execute();

    const result = await getProductCategories('en');

    expect(result).toHaveLength(1);
    expect(result[0].description_id).toBeNull();
    expect(result[0].description_en).toBeNull();
    expect(result[0].name_en).toEqual('Test Category');
  });

  it('should work with both language parameters', async () => {
    await db.insert(productCategoriesTable)
      .values({
        slug: 'test-category',
        name_id: 'Kategori Test',
        name_en: 'Test Category',
        description_id: 'Deskripsi test',
        description_en: 'Test description',
        sort_order: 1
      })
      .execute();

    const resultEn = await getProductCategories('en');
    const resultId = await getProductCategories('id');

    // Both should return the same data structure
    expect(resultEn).toHaveLength(1);
    expect(resultId).toHaveLength(1);
    
    // Both should contain all localized fields
    expect(resultEn[0].name_id).toEqual('Kategori Test');
    expect(resultEn[0].name_en).toEqual('Test Category');
    expect(resultId[0].name_id).toEqual('Kategori Test');
    expect(resultId[0].name_en).toEqual('Test Category');
  });
});
