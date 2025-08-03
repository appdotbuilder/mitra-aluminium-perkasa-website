
import { db } from '../db';
import { servicesTable } from '../db/schema';
import { type GetServicesInput, type Service } from '../schema';
import { eq, asc } from 'drizzle-orm';

export async function getServices(input: GetServicesInput): Promise<Service[]> {
  try {
    let results;

    // Build the query based on conditions
    if (input.featured !== undefined && input.limit !== undefined) {
      results = await db.select()
        .from(servicesTable)
        .where(eq(servicesTable.featured, input.featured))
        .orderBy(asc(servicesTable.sort_order))
        .limit(input.limit)
        .execute();
    } else if (input.featured !== undefined) {
      results = await db.select()
        .from(servicesTable)
        .where(eq(servicesTable.featured, input.featured))
        .orderBy(asc(servicesTable.sort_order))
        .execute();
    } else if (input.limit !== undefined) {
      results = await db.select()
        .from(servicesTable)
        .orderBy(asc(servicesTable.sort_order))
        .limit(input.limit)
        .execute();
    } else {
      results = await db.select()
        .from(servicesTable)
        .orderBy(asc(servicesTable.sort_order))
        .execute();
    }

    // Return services with proper field mapping - no conversion needed for non-numeric fields
    return results.map(service => ({
      id: service.id,
      slug: service.slug,
      title_id: service.title_id,
      title_en: service.title_en,
      description_id: service.description_id,
      description_en: service.description_en,
      content_id: service.content_id,
      content_en: service.content_en,
      image_url: service.image_url,
      featured: service.featured,
      sort_order: service.sort_order,
      created_at: service.created_at,
      updated_at: service.updated_at
    }));
  } catch (error) {
    console.error('Get services failed:', error);
    throw error;
  }
}
