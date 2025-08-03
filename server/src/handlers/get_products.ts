
import { db } from '../db';
import { productsTable } from '../db/schema';
import { type GetProductsInput, type Product } from '../schema';
import { eq, and, SQL, asc } from 'drizzle-orm';

export async function getProducts(input: GetProductsInput): Promise<Product[]> {
  try {
    // Build conditions array for filtering
    const conditions: SQL<unknown>[] = [];

    if (input.category_id !== undefined) {
      conditions.push(eq(productsTable.category_id, input.category_id));
    }

    if (input.featured !== undefined) {
      conditions.push(eq(productsTable.featured, input.featured));
    }

    if (input.is_ready_to_install !== undefined) {
      conditions.push(eq(productsTable.is_ready_to_install, input.is_ready_to_install));
    }

    // Build the complete query at once without reassignments
    const baseQuery = db.select().from(productsTable);
    
    const queryWithConditions = conditions.length > 0 
      ? baseQuery.where(conditions.length === 1 ? conditions[0] : and(...conditions))
      : baseQuery;

    const queryWithOrder = queryWithConditions.orderBy(asc(productsTable.sort_order));

    const queryWithLimit = input.limit !== undefined 
      ? queryWithOrder.limit(input.limit)
      : queryWithOrder;

    const finalQuery = input.offset !== undefined 
      ? queryWithLimit.offset(input.offset)
      : queryWithLimit;

    const results = await finalQuery.execute();

    // Convert numeric fields and return localized content based on language
    return results.map(product => ({
      ...product,
      // Convert numeric fields back to numbers
      price: product.price ? parseFloat(product.price) : null,
      price_range_min: product.price_range_min ? parseFloat(product.price_range_min) : null,
      price_range_max: product.price_range_max ? parseFloat(product.price_range_max) : null,
      // Return localized name, description, and specifications based on language
      name_id: product.name_id,
      name_en: product.name_en,
      description_id: product.description_id,
      description_en: product.description_en,
      specifications_id: product.specifications_id,
      specifications_en: product.specifications_en
    }));
  } catch (error) {
    console.error('Get products failed:', error);
    throw error;
  }
}
