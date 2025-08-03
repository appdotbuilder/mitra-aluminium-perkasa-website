
import { afterEach, beforeEach, describe, expect, it } from 'bun:test';
import { resetDB, createDB } from '../helpers';
import { db } from '../db';
import { servicesTable, faqsTable } from '../db/schema';
import { type GetServiceBySlugInput } from '../schema';
import { getServiceBySlug } from '../handlers/get_service_by_slug';

describe('getServiceBySlug', () => {
  beforeEach(createDB);
  afterEach(resetDB);

  it('should return a service by slug with Indonesian language', async () => {
    // Create test service
    await db.insert(servicesTable)
      .values({
        slug: 'web-development',
        title_id: 'Pengembangan Web',
        title_en: 'Web Development',
        description_id: 'Layanan pengembangan web profesional',
        description_en: 'Professional web development services',
        content_id: 'Konten lengkap tentang pengembangan web',
        content_en: 'Complete content about web development',
        image_url: 'https://example.com/web-dev.jpg',
        featured: true,
        sort_order: 1
      })
      .execute();

    const input: GetServiceBySlugInput = {
      slug: 'web-development',
      language: 'id'
    };

    const result = await getServiceBySlug(input);

    expect(result).not.toBeNull();
    expect(result!.slug).toEqual('web-development');
    expect(result!.title_id).toEqual('Pengembangan Web');
    expect(result!.title_en).toEqual('Web Development');
    expect(result!.description_id).toEqual('Layanan pengembangan web profesional');
    expect(result!.description_en).toEqual('Professional web development services');
    expect(result!.content_id).toEqual('Konten lengkap tentang pengembangan web');
    expect(result!.content_en).toEqual('Complete content about web development');
    expect(result!.image_url).toEqual('https://example.com/web-dev.jpg');
    expect(result!.featured).toBe(true);
    expect(result!.sort_order).toEqual(1);
    expect(result!.id).toBeDefined();
    expect(result!.created_at).toBeInstanceOf(Date);
    expect(result!.updated_at).toBeInstanceOf(Date);
  });

  it('should return a service by slug with English language', async () => {
    // Create test service
    await db.insert(servicesTable)
      .values({
        slug: 'mobile-app-development',
        title_id: 'Pengembangan Aplikasi Mobile',
        title_en: 'Mobile App Development',
        description_id: 'Layanan pengembangan aplikasi mobile',
        description_en: 'Mobile application development services',
        content_id: 'Konten mobile app development',
        content_en: 'Mobile app development content',
        image_url: 'https://example.com/mobile-dev.jpg',
        featured: false,
        sort_order: 2
      })
      .execute();

    const input: GetServiceBySlugInput = {
      slug: 'mobile-app-development',
      language: 'en'
    };

    const result = await getServiceBySlug(input);

    expect(result).not.toBeNull();
    expect(result!.slug).toEqual('mobile-app-development');
    expect(result!.title_id).toEqual('Pengembangan Aplikasi Mobile');
    expect(result!.title_en).toEqual('Mobile App Development');
    expect(result!.description_id).toEqual('Layanan pengembangan aplikasi mobile');
    expect(result!.description_en).toEqual('Mobile application development services');
    expect(result!.featured).toBe(false);
    expect(result!.sort_order).toEqual(2);
  });

  it('should return null for non-existent slug', async () => {
    const input: GetServiceBySlugInput = {
      slug: 'non-existent-service',
      language: 'en'
    };

    const result = await getServiceBySlug(input);

    expect(result).toBeNull();
  });

  it('should return service even when no FAQs exist', async () => {
    // Create service without FAQs
    await db.insert(servicesTable)
      .values({
        slug: 'consulting',
        title_id: 'Konsultasi IT',
        title_en: 'IT Consulting',
        description_id: 'Layanan konsultasi teknologi informasi',
        description_en: 'Information technology consulting services',
        content_id: 'Konten konsultasi IT',
        content_en: 'IT consulting content',
        image_url: 'https://example.com/consulting.jpg',
        featured: true,
        sort_order: 3
      })
      .execute();

    const input: GetServiceBySlugInput = {
      slug: 'consulting',
      language: 'id'
    };

    const result = await getServiceBySlug(input);

    expect(result).not.toBeNull();
    expect(result!.slug).toEqual('consulting');
    expect(result!.title_id).toEqual('Konsultasi IT');
    expect(result!.title_en).toEqual('IT Consulting');
  });

  it('should handle service with related FAQs', async () => {
    // Create service first
    const serviceResult = await db.insert(servicesTable)
      .values({
        slug: 'ui-ux-design',
        title_id: 'Desain UI/UX',
        title_en: 'UI/UX Design',
        description_id: 'Layanan desain antarmuka pengguna',
        description_en: 'User interface design services',
        content_id: 'Konten desain UI/UX',
        content_en: 'UI/UX design content',
        image_url: 'https://example.com/ui-ux.jpg',
        featured: true,
        sort_order: 4
      })
      .returning()
      .execute();

    const serviceId = serviceResult[0].id;

    // Create related FAQ
    await db.insert(faqsTable)
      .values({
        question_id: 'Berapa lama proses desain?',
        question_en: 'How long does the design process take?',
        answer_id: 'Proses desain biasanya memakan waktu 2-4 minggu',
        answer_en: 'The design process usually takes 2-4 weeks',
        service_id: serviceId,
        sort_order: 1
      })
      .execute();

    const input: GetServiceBySlugInput = {
      slug: 'ui-ux-design',
      language: 'en'
    };

    const result = await getServiceBySlug(input);

    expect(result).not.toBeNull();
    expect(result!.slug).toEqual('ui-ux-design');
    expect(result!.title_en).toEqual('UI/UX Design');
    expect(result!.description_en).toEqual('User interface design services');
  });
});
