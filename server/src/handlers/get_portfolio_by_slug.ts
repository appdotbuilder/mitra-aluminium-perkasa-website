
import { db } from '../db';
import { portfolioProjectsTable, portfolioImagesTable } from '../db/schema';
import { type GetPortfolioBySlugInput, type PortfolioProject } from '../schema';
import { eq } from 'drizzle-orm';

export async function getPortfolioBySlug(input: GetPortfolioBySlugInput): Promise<PortfolioProject | null> {
  try {
    // Query portfolio project by slug with images
    const results = await db.select()
      .from(portfolioProjectsTable)
      .leftJoin(portfolioImagesTable, eq(portfolioProjectsTable.id, portfolioImagesTable.project_id))
      .where(eq(portfolioProjectsTable.slug, input.slug))
      .execute();

    if (results.length === 0) {
      return null;
    }

    // Extract project data from first result
    const projectData = results[0].portfolio_projects;

    // Build localized project object based on language
    const project: PortfolioProject = {
      id: projectData.id,
      slug: projectData.slug,
      title_id: projectData.title_id,
      title_en: projectData.title_en,
      description_id: projectData.description_id,
      description_en: projectData.description_en,
      case_study_id: projectData.case_study_id,
      case_study_en: projectData.case_study_en,
      location: projectData.location,
      completion_date: projectData.completion_date,
      client_name: projectData.client_name,
      featured: projectData.featured,
      sort_order: projectData.sort_order,
      created_at: projectData.created_at,
      updated_at: projectData.updated_at
    };

    return project;
  } catch (error) {
    console.error('Portfolio project retrieval failed:', error);
    throw error;
  }
}
