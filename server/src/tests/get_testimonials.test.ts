
import { afterEach, beforeEach, describe, expect, it } from 'bun:test';
import { resetDB, createDB } from '../helpers';
import { db } from '../db';
import { testimonialsTable } from '../db/schema';
import { getTestimonials } from '../handlers/get_testimonials';

describe('getTestimonials', () => {
  beforeEach(createDB);
  afterEach(resetDB);

  it('should return all testimonials ordered by sort_order', async () => {
    // Create test testimonials with different sort orders
    await db.insert(testimonialsTable).values([
      {
        client_name: 'John Doe',
        client_company: 'Company A',
        content_id: 'Testimoni bagus dari John',
        content_en: 'Great testimonial from John',
        rating: 5,
        featured: false,
        sort_order: 2
      },
      {
        client_name: 'Jane Smith',
        client_company: 'Company B',
        content_id: 'Testimoni hebat dari Jane',
        content_en: 'Amazing testimonial from Jane',
        rating: 4,
        featured: true,
        sort_order: 1
      }
    ]).execute();

    const results = await getTestimonials('en');

    expect(results).toHaveLength(2);
    // Should be ordered by sort_order (Jane first, then John)
    expect(results[0].client_name).toEqual('Jane Smith');
    expect(results[1].client_name).toEqual('John Doe');
    expect(results[0].content_en).toEqual('Amazing testimonial from Jane');
    expect(results[1].content_en).toEqual('Great testimonial from John');
  });

  it('should filter by featured status when provided', async () => {
    // Create testimonials with different featured status
    await db.insert(testimonialsTable).values([
      {
        client_name: 'Featured Client',
        content_id: 'Testimoni unggulan',
        content_en: 'Featured testimonial',
        rating: 5,
        featured: true,
        sort_order: 1
      },
      {
        client_name: 'Regular Client',
        content_id: 'Testimoni biasa',
        content_en: 'Regular testimonial',
        rating: 4,
        featured: false,
        sort_order: 2
      }
    ]).execute();

    const featuredResults = await getTestimonials('en', true);
    const nonFeaturedResults = await getTestimonials('en', false);

    expect(featuredResults).toHaveLength(1);
    expect(featuredResults[0].client_name).toEqual('Featured Client');
    expect(featuredResults[0].featured).toBe(true);

    expect(nonFeaturedResults).toHaveLength(1);
    expect(nonFeaturedResults[0].client_name).toEqual('Regular Client');
    expect(nonFeaturedResults[0].featured).toBe(false);
  });

  it('should return testimonials with all required fields', async () => {
    await db.insert(testimonialsTable).values({
      client_name: 'Test Client',
      client_company: 'Test Company',
      content_id: 'Konten testimoni dalam bahasa Indonesia',
      content_en: 'Testimonial content in English',
      rating: 5,
      featured: true,
      sort_order: 1
    }).execute();

    const results = await getTestimonials('id');

    expect(results).toHaveLength(1);
    const testimonial = results[0];
    
    expect(testimonial.id).toBeDefined();
    expect(testimonial.client_name).toEqual('Test Client');
    expect(testimonial.client_company).toEqual('Test Company');
    expect(testimonial.content_id).toEqual('Konten testimoni dalam bahasa Indonesia');
    expect(testimonial.content_en).toEqual('Testimonial content in English');
    expect(testimonial.rating).toEqual(5);
    expect(testimonial.featured).toBe(true);
    expect(testimonial.sort_order).toEqual(1);
    expect(testimonial.created_at).toBeInstanceOf(Date);
  });

  it('should return empty array when no testimonials exist', async () => {
    const results = await getTestimonials('en');
    expect(results).toHaveLength(0);
  });

  it('should handle null client_company correctly', async () => {
    await db.insert(testimonialsTable).values({
      client_name: 'Individual Client',
      client_company: null,
      content_id: 'Testimoni individual',
      content_en: 'Individual testimonial',
      rating: 4,
      featured: false,
      sort_order: 1
    }).execute();

    const results = await getTestimonials('en');

    expect(results).toHaveLength(1);
    expect(results[0].client_name).toEqual('Individual Client');
    expect(results[0].client_company).toBeNull();
  });
});
