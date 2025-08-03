
import { db } from '../db';
import { testimonialsTable } from '../db/schema';
import { type Language, type Testimonial } from '../schema';
import { eq, asc, and, type SQL } from 'drizzle-orm';

export async function getTestimonials(language: Language, featured?: boolean): Promise<Testimonial[]> {
  try {
    // Build conditions array
    const conditions: SQL<unknown>[] = [];

    if (featured !== undefined) {
      conditions.push(eq(testimonialsTable.featured, featured));
    }

    // Execute the query with proper chaining
    const results = conditions.length > 0
      ? await db.select()
          .from(testimonialsTable)
          .where(conditions.length === 1 ? conditions[0] : and(...conditions))
          .orderBy(asc(testimonialsTable.sort_order))
          .execute()
      : await db.select()
          .from(testimonialsTable)
          .orderBy(asc(testimonialsTable.sort_order))
          .execute();

    // Return results directly since all fields are already correct
    return results;
  } catch (error) {
    console.error('Fetching testimonials failed:', error);
    throw error;
  }
}
