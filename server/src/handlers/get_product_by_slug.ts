
import { db } from '../db';
import { productsTable, productImagesTable, productCategoriesTable } from '../db/schema';
import { type GetProductBySlugInput, type Product } from '../schema';
import { eq } from 'drizzle-orm';

export async function getProductBySlug(input: GetProductBySlugInput): Promise<Product | null> {
  try {
    // Query product with category join
    const results = await db.select()
      .from(productsTable)
      .innerJoin(productCategoriesTable, eq(productsTable.category_id, productCategoriesTable.id))
      .where(eq(productsTable.slug, input.slug))
      .execute();

    if (results.length === 0) {
      return null;
    }

    const result = results[0];
    const productData = result.products;

    // Convert numeric fields and return localized product
    return {
      id: productData.id,
      slug: productData.slug,
      name_id: productData.name_id,
      name_en: productData.name_en,
      description_id: productData.description_id,
      description_en: productData.description_en,
      specifications_id: productData.specifications_id,
      specifications_en: productData.specifications_en,
      price: productData.price ? parseFloat(productData.price) : null,
      price_range_min: productData.price_range_min ? parseFloat(productData.price_range_min) : null,
      price_range_max: productData.price_range_max ? parseFloat(productData.price_range_max) : null,
      currency: productData.currency,
      is_ready_to_install: productData.is_ready_to_install,
      is_custom_only: productData.is_custom_only,
      featured: productData.featured,
      category_id: productData.category_id,
      sort_order: productData.sort_order,
      created_at: productData.created_at,
      updated_at: productData.updated_at
    };
  } catch (error) {
    console.error('Get product by slug failed:', error);
    throw error;
  }
}
