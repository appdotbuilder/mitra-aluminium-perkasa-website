
import { afterEach, beforeEach, describe, expect, it } from 'bun:test';
import { resetDB, createDB } from '../helpers';
import { db } from '../db';
import { servicesTable } from '../db/schema';
import { type GetServicesInput } from '../schema';
import { getServices } from '../handlers/get_services';

// Test data
const testServices = [
  {
    slug: 'service-1',
    title_id: 'Layanan Pertama',
    title_en: 'First Service',
    description_id: 'Deskripsi layanan pertama',
    description_en: 'First service description',
    content_id: 'Konten lengkap layanan pertama',
    content_en: 'Complete content for first service',
    image_url: 'https://example.com/service1.jpg',
    featured: true,
    sort_order: 1
  },
  {
    slug: 'service-2',
    title_id: 'Layanan Kedua',
    title_en: 'Second Service',
    description_id: 'Deskripsi layanan kedua',
    description_en: 'Second service description',
    content_id: 'Konten lengkap layanan kedua',
    content_en: 'Complete content for second service',
    image_url: 'https://example.com/service2.jpg',
    featured: false,
    sort_order: 2
  },
  {
    slug: 'service-3',
    title_id: 'Layanan Ketiga',
    title_en: 'Third Service',
    description_id: 'Deskripsi layanan ketiga',
    description_en: 'Third service description',
    content_id: 'Konten lengkap layanan ketiga',
    content_en: 'Complete content for third service',
    image_url: 'https://example.com/service3.jpg',
    featured: true,
    sort_order: 3
  }
];

describe('getServices', () => {
  beforeEach(createDB);
  afterEach(resetDB);

  it('should return all services ordered by sort_order', async () => {
    // Insert test services
    await db.insert(servicesTable).values(testServices).execute();

    const input: GetServicesInput = {
      language: 'en'
    };

    const result = await getServices(input);

    expect(result).toHaveLength(3);
    expect(result[0].title_en).toEqual('First Service');
    expect(result[1].title_en).toEqual('Second Service');
    expect(result[2].title_en).toEqual('Third Service');
    
    // Verify sort order
    expect(result[0].sort_order).toEqual(1);
    expect(result[1].sort_order).toEqual(2);
    expect(result[2].sort_order).toEqual(3);
  });

  it('should filter by featured status', async () => {
    // Insert test services
    await db.insert(servicesTable).values(testServices).execute();

    const input: GetServicesInput = {
      language: 'en',
      featured: true
    };

    const result = await getServices(input);

    expect(result).toHaveLength(2);
    expect(result[0].title_en).toEqual('First Service');
    expect(result[1].title_en).toEqual('Third Service');
    expect(result[0].featured).toBe(true);
    expect(result[1].featured).toBe(true);
  });

  it('should limit results when limit is specified', async () => {
    // Insert test services
    await db.insert(servicesTable).values(testServices).execute();

    const input: GetServicesInput = {
      language: 'en',
      limit: 2
    };

    const result = await getServices(input);

    expect(result).toHaveLength(2);
    expect(result[0].title_en).toEqual('First Service');
    expect(result[1].title_en).toEqual('Second Service');
  });

  it('should return services with all required fields', async () => {
    // Insert one test service
    await db.insert(servicesTable).values([testServices[0]]).execute();

    const input: GetServicesInput = {
      language: 'en'
    };

    const result = await getServices(input);

    expect(result).toHaveLength(1);
    const service = result[0];
    
    expect(service.id).toBeDefined();
    expect(service.slug).toEqual('service-1');
    expect(service.title_id).toEqual('Layanan Pertama');
    expect(service.title_en).toEqual('First Service');
    expect(service.description_id).toEqual('Deskripsi layanan pertama');
    expect(service.description_en).toEqual('First service description');
    expect(service.content_id).toEqual('Konten lengkap layanan pertama');
    expect(service.content_en).toEqual('Complete content for first service');
    expect(service.image_url).toEqual('https://example.com/service1.jpg');
    expect(service.featured).toBe(true);
    expect(service.sort_order).toEqual(1);
    expect(service.created_at).toBeInstanceOf(Date);
    expect(service.updated_at).toBeInstanceOf(Date);
  });

  it('should return empty array when no services exist', async () => {
    const input: GetServicesInput = {
      language: 'en'
    };

    const result = await getServices(input);

    expect(result).toHaveLength(0);
    expect(result).toEqual([]);
  });

  it('should filter non-featured services correctly', async () => {
    // Insert test services
    await db.insert(servicesTable).values(testServices).execute();

    const input: GetServicesInput = {
      language: 'en',
      featured: false
    };

    const result = await getServices(input);

    expect(result).toHaveLength(1);
    expect(result[0].title_en).toEqual('Second Service');
    expect(result[0].featured).toBe(false);
  });

  it('should apply both featured filter and limit', async () => {
    // Insert test services
    await db.insert(servicesTable).values(testServices).execute();

    const input: GetServicesInput = {
      language: 'en',
      featured: true,
      limit: 1
    };

    const result = await getServices(input);

    expect(result).toHaveLength(1);
    expect(result[0].title_en).toEqual('First Service');
    expect(result[0].featured).toBe(true);
  });
});
