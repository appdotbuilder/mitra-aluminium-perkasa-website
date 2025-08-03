
import { db } from '../db';
import { portfolioProjectsTable } from '../db/schema';
import { type GetPortfolioInput, type PortfolioProject } from '../schema';
import { eq, desc, SQL, and } from 'drizzle-orm';

export async function getPortfolio(input: GetPortfolioInput): Promise<PortfolioProject[]> {
  try {
    // Build conditions array for filtering
    const conditions: SQL<unknown>[] = [];

    // Filter by featured status if provided
    if (input.featured !== undefined) {
      conditions.push(eq(portfolioProjectsTable.featured, input.featured));
    }

    // Build query based on conditions and pagination
    let query;
    
    if (conditions.length > 0) {
      // Query with conditions
      query = db.select()
        .from(portfolioProjectsTable)
        .where(conditions.length === 1 ? conditions[0] : and(...conditions))
        .orderBy(portfolioProjectsTable.sort_order, desc(portfolioProjectsTable.completion_date));
    } else {
      // Query without conditions
      query = db.select()
        .from(portfolioProjectsTable)
        .orderBy(portfolioProjectsTable.sort_order, desc(portfolioProjectsTable.completion_date));
    }

    // Apply pagination if needed
    if (input.limit !== undefined && input.offset !== undefined) {
      query = query.limit(input.limit).offset(input.offset);
    } else if (input.limit !== undefined) {
      query = query.limit(input.limit);
    } else if (input.offset !== undefined) {
      query = query.offset(input.offset);
    }

    const results = await query.execute();

    // Return projects (no numeric conversion needed - all fields are already properly typed)
    return results;
  } catch (error) {
    console.error('Portfolio retrieval failed:', error);
    throw error;
  }
}
