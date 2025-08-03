
import { afterEach, beforeEach, describe, expect, it } from 'bun:test';
import { resetDB, createDB } from '../helpers';
import { db } from '../db';
import { contactFormsTable } from '../db/schema';
import { type CreateContactFormInput } from '../schema';
import { createContactForm } from '../handlers/create_contact_form';
import { eq } from 'drizzle-orm';

// Test input with all required fields
const testInput: CreateContactFormInput = {
  name: 'John Doe',
  email: 'john.doe@example.com',
  phone: '+1234567890',
  subject: 'Test Inquiry',
  message: 'This is a test message for contact form submission.',
  language: 'en'
};

// Test input without optional phone field
const testInputWithoutPhone: CreateContactFormInput = {
  name: 'Jane Smith',
  email: 'jane.smith@example.com',
  subject: 'Another Test',
  message: 'Test message without phone number.',
  language: 'id'
};

describe('createContactForm', () => {
  beforeEach(createDB);
  afterEach(resetDB);

  it('should create a contact form with all fields', async () => {
    const result = await createContactForm(testInput);

    // Basic field validation
    expect(result.name).toEqual('John Doe');
    expect(result.email).toEqual('john.doe@example.com');
    expect(result.phone).toEqual('+1234567890');
    expect(result.subject).toEqual('Test Inquiry');
    expect(result.message).toEqual(testInput.message);
    expect(result.language).toEqual('en');
    expect(result.status).toEqual('new');
    expect(result.id).toBeDefined();
    expect(result.created_at).toBeInstanceOf(Date);
  });

  it('should create a contact form without optional phone field', async () => {
    const result = await createContactForm(testInputWithoutPhone);

    // Verify phone is null when not provided
    expect(result.name).toEqual('Jane Smith');
    expect(result.email).toEqual('jane.smith@example.com');
    expect(result.phone).toBeNull();
    expect(result.subject).toEqual('Another Test');
    expect(result.message).toEqual(testInputWithoutPhone.message);
    expect(result.language).toEqual('id');
    expect(result.status).toEqual('new');
    expect(result.id).toBeDefined();
    expect(result.created_at).toBeInstanceOf(Date);
  });

  it('should save contact form to database', async () => {
    const result = await createContactForm(testInput);

    // Query database to verify record was saved
    const contactForms = await db.select()
      .from(contactFormsTable)
      .where(eq(contactFormsTable.id, result.id))
      .execute();

    expect(contactForms).toHaveLength(1);
    expect(contactForms[0].name).toEqual('John Doe');
    expect(contactForms[0].email).toEqual('john.doe@example.com');
    expect(contactForms[0].phone).toEqual('+1234567890');
    expect(contactForms[0].subject).toEqual('Test Inquiry');
    expect(contactForms[0].message).toEqual(testInput.message);
    expect(contactForms[0].language).toEqual('en');
    expect(contactForms[0].status).toEqual('new');
    expect(contactForms[0].created_at).toBeInstanceOf(Date);
  });

  it('should handle Indonesian language setting', async () => {
    const indonesianInput: CreateContactFormInput = {
      name: 'Budi Santoso',
      email: 'budi@example.com',
      subject: 'Pertanyaan Produk',
      message: 'Saya ingin menanyakan tentang produk Anda.',
      language: 'id'
    };

    const result = await createContactForm(indonesianInput);

    expect(result.language).toEqual('id');
    expect(result.name).toEqual('Budi Santoso');
    expect(result.subject).toEqual('Pertanyaan Produk');
    expect(result.status).toEqual('new');
  });
});
