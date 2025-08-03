
import { afterEach, beforeEach, describe, expect, it } from 'bun:test';
import { resetDB, createDB } from '../helpers';
import { db } from '../db';
import { portfolioProjectsTable } from '../db/schema';
import { type GetPortfolioInput } from '../schema';
import { getPortfolio } from '../handlers/get_portfolio';

describe('getPortfolio', () => {
  beforeEach(createDB);
  afterEach(resetDB);

  // Create test data helper
  const createTestProject = async (overrides: Partial<any> = {}) => {
    const defaults = {
      slug: `test-project-${Math.random().toString(36).substr(2, 9)}`,
      title_id: 'Proyek Test',
      title_en: 'Test Project',
      description_id: 'Deskripsi proyek test',
      description_en: 'Test project description',
      case_study_id: 'Studi kasus test',
      case_study_en: 'Test case study',
      location: 'Jakarta',
      completion_date: new Date('2023-06-15'),
      client_name: 'Test Client',
      featured: false,
      sort_order: 0
    };

    const result = await db.insert(portfolioProjectsTable)
      .values({ ...defaults, ...overrides })
      .returning()
      .execute();

    return result[0];
  };

  it('should return all portfolio projects when no filters applied', async () => {
    // Create test projects
    await createTestProject({ title_en: 'Project 1', sort_order: 1 });
    await createTestProject({ title_en: 'Project 2', sort_order: 2 });

    const input: GetPortfolioInput = {
      language: 'en'
    };

    const result = await getPortfolio(input);

    expect(result).toHaveLength(2);
    expect(result[0].title_en).toEqual('Project 1');
    expect(result[1].title_en).toEqual('Project 2');
    expect(result[0].id).toBeDefined();
    expect(result[0].created_at).toBeInstanceOf(Date);
  });

  it('should filter by featured status', async () => {
    // Create featured and non-featured projects
    await createTestProject({ title_en: 'Featured Project', featured: true });
    await createTestProject({ title_en: 'Regular Project', featured: false });

    const input: GetPortfolioInput = {
      language: 'en',
      featured: true
    };

    const result = await getPortfolio(input);

    expect(result).toHaveLength(1);
    expect(result[0].title_en).toEqual('Featured Project');
    expect(result[0].featured).toBe(true);
  });

  it('should apply pagination with limit', async () => {
    // Create multiple projects
    await createTestProject({ title_en: 'Project 1', sort_order: 1 });
    await createTestProject({ title_en: 'Project 2', sort_order: 2 });
    await createTestProject({ title_en: 'Project 3', sort_order: 3 });

    const input: GetPortfolioInput = {
      language: 'en',
      limit: 2
    };

    const result = await getPortfolio(input);

    expect(result).toHaveLength(2);
    expect(result[0].title_en).toEqual('Project 1');
    expect(result[1].title_en).toEqual('Project 2');
  });

  it('should apply pagination with offset', async () => {
    // Create multiple projects
    await createTestProject({ title_en: 'Project 1', sort_order: 1 });
    await createTestProject({ title_en: 'Project 2', sort_order: 2 });
    await createTestProject({ title_en: 'Project 3', sort_order: 3 });

    const input: GetPortfolioInput = {
      language: 'en',
      limit: 2,
      offset: 1
    };

    const result = await getPortfolio(input);

    expect(result).toHaveLength(2);
    expect(result[0].title_en).toEqual('Project 2');
    expect(result[1].title_en).toEqual('Project 3');
  });

  it('should order by sort_order then completion_date descending', async () => {
    // Create projects with different sort orders and completion dates
    await createTestProject({
      title_en: 'Project A',
      sort_order: 2,
      completion_date: new Date('2023-01-01')
    });
    await createTestProject({
      title_en: 'Project B',
      sort_order: 1,
      completion_date: new Date('2023-12-01')
    });
    await createTestProject({
      title_en: 'Project C',
      sort_order: 1,
      completion_date: new Date('2023-06-01')
    });

    const input: GetPortfolioInput = {
      language: 'en'
    };

    const result = await getPortfolio(input);

    expect(result).toHaveLength(3);
    // First: sort_order 1, most recent completion_date
    expect(result[0].title_en).toEqual('Project B');
    expect(result[0].sort_order).toBe(1);
    // Second: sort_order 1, older completion_date
    expect(result[1].title_en).toEqual('Project C');
    expect(result[1].sort_order).toBe(1);
    // Third: sort_order 2
    expect(result[2].title_en).toEqual('Project A');
    expect(result[2].sort_order).toBe(2);
  });

  it('should combine featured filter with pagination', async () => {
    // Create mix of featured and non-featured projects
    await createTestProject({ title_en: 'Featured 1', featured: true, sort_order: 1 });
    await createTestProject({ title_en: 'Regular 1', featured: false, sort_order: 2 });
    await createTestProject({ title_en: 'Featured 2', featured: true, sort_order: 3 });
    await createTestProject({ title_en: 'Featured 3', featured: true, sort_order: 4 });

    const input: GetPortfolioInput = {
      language: 'en',
      featured: true,
      limit: 2,
      offset: 1
    };

    const result = await getPortfolio(input);

    expect(result).toHaveLength(2);
    expect(result[0].title_en).toEqual('Featured 2');
    expect(result[1].title_en).toEqual('Featured 3');
    expect(result.every(project => project.featured)).toBe(true);
  });

  it('should return empty array when no projects match filters', async () => {
    // Create only non-featured projects
    await createTestProject({ featured: false });

    const input: GetPortfolioInput = {
      language: 'en',
      featured: true
    };

    const result = await getPortfolio(input);

    expect(result).toHaveLength(0);
  });
});
