
import { db } from '../db';
import { productCategoriesTable } from '../db/schema';
import { type Language, type ProductCategory } from '../schema';
import { asc } from 'drizzle-orm';

export async function getProductCategories(language: Language): Promise<ProductCategory[]> {
  try {
    const results = await db.select()
      .from(productCategoriesTable)
      .orderBy(asc(productCategoriesTable.sort_order))
      .execute();

    return results.map(category => ({
      id: category.id,
      slug: category.slug,
      name_id: category.name_id,
      name_en: category.name_en,
      description_id: category.description_id,
      description_en: category.description_en,
      sort_order: category.sort_order,
      created_at: category.created_at
    }));
  } catch (error) {
    console.error('Failed to fetch product categories:', error);
    throw error;
  }
}
