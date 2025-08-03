
import { db } from '../db';
import { servicesTable, faqsTable } from '../db/schema';
import { type GetServiceBySlugInput, type Service } from '../schema';
import { eq } from 'drizzle-orm';

export async function getServiceBySlug(input: GetServiceBySlugInput): Promise<Service | null> {
  try {
    // First, get the service by slug
    const serviceResults = await db.select()
      .from(servicesTable)
      .where(eq(servicesTable.slug, input.slug))
      .execute();

    if (serviceResults.length === 0) {
      return null;
    }

    const service = serviceResults[0];

    // Return service with all fields (localized content will be handled by the consumer)
    return {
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
    };
  } catch (error) {
    console.error('Get service by slug failed:', error);
    throw error;
  }
}
