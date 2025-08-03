
import { db } from '../db';
import { faqsTable } from '../db/schema';
import { type Language, type FAQ } from '../schema';
import { eq, asc } from 'drizzle-orm';

export async function getFAQs(language: Language, serviceId?: number): Promise<FAQ[]> {
  try {
    const baseQuery = db.select().from(faqsTable);
    
    const results = serviceId !== undefined
      ? await baseQuery
          .where(eq(faqsTable.service_id, serviceId))
          .orderBy(asc(faqsTable.sort_order))
          .execute()
      : await baseQuery
          .orderBy(asc(faqsTable.sort_order))
          .execute();

    return results;
  } catch (error) {
    console.error('FAQ retrieval failed:', error);
    throw error;
  }
}
