
import { afterEach, beforeEach, describe, expect, it } from 'bun:test';
import { resetDB, createDB } from '../helpers';
import { db } from '../db';
import { faqsTable, servicesTable } from '../db/schema';
import { getFAQs } from '../handlers/get_faqs';

describe('getFAQs', () => {
  beforeEach(createDB);
  afterEach(resetDB);

  it('should return FAQs ordered by sort_order', async () => {
    // Create test FAQs with different sort orders
    await db.insert(faqsTable).values([
      {
        question_id: 'Pertanyaan 3',
        question_en: 'Question 3',
        answer_id: 'Jawaban 3',
        answer_en: 'Answer 3',
        sort_order: 3
      },
      {
        question_id: 'Pertanyaan 1',
        question_en: 'Question 1',
        answer_id: 'Jawaban 1',
        answer_en: 'Answer 1',
        sort_order: 1
      },
      {
        question_id: 'Pertanyaan 2',
        question_en: 'Question 2',
        answer_id: 'Jawaban 2',
        answer_en: 'Answer 2',
        sort_order: 2
      }
    ]).execute();

    const result = await getFAQs('en');

    expect(result).toHaveLength(3);
    expect(result[0].sort_order).toEqual(1);
    expect(result[1].sort_order).toEqual(2);
    expect(result[2].sort_order).toEqual(3);
  });

  it('should return localized content for Indonesian language', async () => {
    await db.insert(faqsTable).values({
      question_id: 'Apa itu layanan ini?',
      question_en: 'What is this service?',
      answer_id: 'Ini adalah layanan terbaik',
      answer_en: 'This is the best service',
      sort_order: 1
    }).execute();

    const result = await getFAQs('id');

    expect(result).toHaveLength(1);
    expect(result[0].question_id).toEqual('Apa itu layanan ini?');
    expect(result[0].question_en).toEqual('What is this service?');
    expect(result[0].answer_id).toEqual('Ini adalah layanan terbaik');
    expect(result[0].answer_en).toEqual('This is the best service');
  });

  it('should return localized content for English language', async () => {
    await db.insert(faqsTable).values({
      question_id: 'Apa itu layanan ini?',
      question_en: 'What is this service?',
      answer_id: 'Ini adalah layanan terbaik',
      answer_en: 'This is the best service',
      sort_order: 1
    }).execute();

    const result = await getFAQs('en');

    expect(result).toHaveLength(1);
    expect(result[0].question_id).toEqual('Apa itu layanan ini?');
    expect(result[0].question_en).toEqual('What is this service?');
    expect(result[0].answer_id).toEqual('Ini adalah layanan terbaik');
    expect(result[0].answer_en).toEqual('This is the best service');
  });

  it('should filter FAQs by service_id when provided', async () => {
    // Create a test service first
    const serviceResult = await db.insert(servicesTable).values({
      slug: 'test-service',
      title_id: 'Layanan Test',
      title_en: 'Test Service',
      description_id: 'Deskripsi layanan test',
      description_en: 'Test service description',
      content_id: 'Konten layanan test',
      content_en: 'Test service content',
      image_url: 'https://example.com/image.jpg',
      featured: false,
      sort_order: 1
    }).returning().execute();

    const serviceId = serviceResult[0].id;

    // Create FAQs - some with service_id, some without
    await db.insert(faqsTable).values([
      {
        question_id: 'FAQ untuk layanan',
        question_en: 'FAQ for service',
        answer_id: 'Jawaban untuk layanan',
        answer_en: 'Answer for service',
        service_id: serviceId,
        sort_order: 1
      },
      {
        question_id: 'FAQ umum',
        question_en: 'General FAQ',
        answer_id: 'Jawaban umum',
        answer_en: 'General answer',
        service_id: null,
        sort_order: 2
      }
    ]).execute();

    const result = await getFAQs('en', serviceId);

    expect(result).toHaveLength(1);
    expect(result[0].service_id).toEqual(serviceId);
    expect(result[0].question_en).toEqual('FAQ for service');
  });

  it('should return all FAQs when no service_id is provided', async () => {
    // Create FAQs with and without service_id
    await db.insert(faqsTable).values([
      {
        question_id: 'FAQ 1',
        question_en: 'FAQ 1',
        answer_id: 'Jawaban 1',
        answer_en: 'Answer 1',
        service_id: 1,
        sort_order: 1
      },
      {
        question_id: 'FAQ 2',
        question_en: 'FAQ 2',
        answer_id: 'Jawaban 2',
        answer_en: 'Answer 2',
        service_id: null,
        sort_order: 2
      }
    ]).execute();

    const result = await getFAQs('en');

    expect(result).toHaveLength(2);
  });

  it('should return empty array when no FAQs exist for service', async () => {
    const result = await getFAQs('en', 999);

    expect(result).toHaveLength(0);
  });

  it('should include all required FAQ fields', async () => {
    await db.insert(faqsTable).values({
      question_id: 'Test question ID',
      question_en: 'Test question EN',
      answer_id: 'Test answer ID',
      answer_en: 'Test answer EN',
      service_id: null,
      sort_order: 1
    }).execute();

    const result = await getFAQs('en');

    expect(result).toHaveLength(1);
    const faq = result[0];
    expect(faq.id).toBeDefined();
    expect(faq.question_id).toEqual('Test question ID');
    expect(faq.question_en).toEqual('Test question EN');
    expect(faq.answer_id).toEqual('Test answer ID');
    expect(faq.answer_en).toEqual('Test answer EN');
    expect(faq.service_id).toBeNull();
    expect(faq.sort_order).toEqual(1);
    expect(faq.created_at).toBeInstanceOf(Date);
  });
});
