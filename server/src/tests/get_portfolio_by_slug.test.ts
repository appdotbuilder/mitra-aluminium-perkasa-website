
import { afterEach, beforeEach, describe, expect, it } from 'bun:test';
import { resetDB, createDB } from '../helpers';
import { db } from '../db';
import { portfolioProjectsTable, portfolioImagesTable } from '../db/schema';
import { type GetPortfolioBySlugInput } from '../schema';
import { getPortfolioBySlug } from '../handlers/get_portfolio_by_slug';

// Test input for Indonesian language
const testInputId: GetPortfolioBySlugInput = {
  slug: 'luxury-villa-renovation',
  language: 'id'
};

// Test input for English language
const testInputEn: GetPortfolioBySlugInput = {
  slug: 'luxury-villa-renovation',
  language: 'en'
};

describe('getPortfolioBySlug', () => {
  beforeEach(createDB);
  afterEach(resetDB);

  it('should return portfolio project by slug', async () => {
    // Create test portfolio project
    const [project] = await db.insert(portfolioProjectsTable)
      .values({
        slug: 'luxury-villa-renovation',
        title_id: 'Renovasi Villa Mewah',
        title_en: 'Luxury Villa Renovation',
        description_id: 'Renovasi komprehensif villa mewah dengan desain modern',
        description_en: 'Comprehensive renovation of luxury villa with modern design',
        case_study_id: 'Studi kasus renovasi villa dengan tantangan struktural',
        case_study_en: 'Case study of villa renovation with structural challenges',
        location: 'Bali, Indonesia',
        completion_date: new Date('2024-01-15'),
        client_name: 'John Doe',
        featured: true,
        sort_order: 1
      })
      .returning()
      .execute();

    const result = await getPortfolioBySlug(testInputId);

    expect(result).not.toBeNull();
    expect(result!.id).toEqual(project.id);
    expect(result!.slug).toEqual('luxury-villa-renovation');
    expect(result!.title_id).toEqual('Renovasi Villa Mewah');
    expect(result!.title_en).toEqual('Luxury Villa Renovation');
    expect(result!.description_id).toEqual('Renovasi komprehensif villa mewah dengan desain modern');
    expect(result!.description_en).toEqual('Comprehensive renovation of luxury villa with modern design');
    expect(result!.case_study_id).toEqual('Studi kasus renovasi villa dengan tantangan struktural');
    expect(result!.case_study_en).toEqual('Case study of villa renovation with structural challenges');
    expect(result!.location).toEqual('Bali, Indonesia');
    expect(result!.completion_date).toEqual(new Date('2024-01-15'));
    expect(result!.client_name).toEqual('John Doe');
    expect(result!.featured).toEqual(true);
    expect(result!.sort_order).toEqual(1);
    expect(result!.created_at).toBeInstanceOf(Date);
    expect(result!.updated_at).toBeInstanceOf(Date);
  });

  it('should return same project data regardless of language parameter', async () => {
    // Create test portfolio project
    await db.insert(portfolioProjectsTable)
      .values({
        slug: 'luxury-villa-renovation',
        title_id: 'Renovasi Villa Mewah',
        title_en: 'Luxury Villa Renovation',
        description_id: 'Renovasi komprehensif villa mewah dengan desain modern',
        description_en: 'Comprehensive renovation of luxury villa with modern design',
        case_study_id: 'Studi kasus renovasi villa dengan tantangan struktural',
        case_study_en: 'Case study of villa renovation with structural challenges',
        location: 'Bali, Indonesia',
        completion_date: new Date('2024-01-15'),
        client_name: 'John Doe',
        featured: true,
        sort_order: 1
      })
      .execute();

    const resultId = await getPortfolioBySlug(testInputId);
    const resultEn = await getPortfolioBySlug(testInputEn);

    expect(resultId).not.toBeNull();
    expect(resultEn).not.toBeNull();
    expect(resultId!.id).toEqual(resultEn!.id);
    expect(resultId!.slug).toEqual(resultEn!.slug);
    expect(resultId!.title_id).toEqual(resultEn!.title_id);
    expect(resultId!.title_en).toEqual(resultEn!.title_en);
  });

  it('should return null for non-existent project', async () => {
    const result = await getPortfolioBySlug({
      slug: 'non-existent-project',
      language: 'id'
    });

    expect(result).toBeNull();
  });

  it('should work with projects that have portfolio images', async () => {
    // Create test portfolio project
    const [project] = await db.insert(portfolioProjectsTable)
      .values({
        slug: 'modern-office-design',
        title_id: 'Desain Kantor Modern',
        title_en: 'Modern Office Design',
        description_id: 'Desain kantor modern dengan konsep terbuka',
        description_en: 'Modern office design with open concept',
        case_study_id: 'Studi kasus desain kantor',
        case_study_en: 'Office design case study',
        location: 'Jakarta, Indonesia',
        completion_date: new Date('2024-02-20'),
        client_name: 'ABC Corp',
        featured: false,
        sort_order: 2
      })
      .returning()
      .execute();

    // Add portfolio images
    await db.insert(portfolioImagesTable)
      .values([
        {
          project_id: project.id,
          image_url: '/images/office-1.jpg',
          alt_text_id: 'Ruang kerja utama',
          alt_text_en: 'Main workspace',
          is_primary: true,
          sort_order: 1
        },
        {
          project_id: project.id,
          image_url: '/images/office-2.jpg',
          alt_text_id: 'Area meeting',
          alt_text_en: 'Meeting area',
          is_primary: false,
          sort_order: 2
        }
      ])
      .execute();

    const result = await getPortfolioBySlug({
      slug: 'modern-office-design',
      language: 'en'
    });

    expect(result).not.toBeNull();
    expect(result!.id).toEqual(project.id);
    expect(result!.slug).toEqual('modern-office-design');
    expect(result!.title_en).toEqual('Modern Office Design');
    expect(result!.location).toEqual('Jakarta, Indonesia');
    expect(result!.client_name).toEqual('ABC Corp');
    expect(result!.featured).toEqual(false);
  });

  it('should handle projects with null optional fields', async () => {
    // Create test portfolio project with null optional fields
    const [project] = await db.insert(portfolioProjectsTable)
      .values({
        slug: 'simple-renovation',
        title_id: 'Renovasi Sederhana',
        title_en: 'Simple Renovation',
        description_id: 'Proyek renovasi sederhana',
        description_en: 'Simple renovation project',
        case_study_id: 'Studi kasus sederhana',
        case_study_en: 'Simple case study',
        location: null,
        completion_date: null,
        client_name: null,
        featured: false,
        sort_order: 3
      })
      .returning()
      .execute();

    const result = await getPortfolioBySlug({
      slug: 'simple-renovation',
      language: 'id'
    });

    expect(result).not.toBeNull();
    expect(result!.id).toEqual(project.id);
    expect(result!.slug).toEqual('simple-renovation');
    expect(result!.location).toBeNull();
    expect(result!.completion_date).toBeNull();
    expect(result!.client_name).toBeNull();
    expect(result!.featured).toEqual(false);
  });
});
