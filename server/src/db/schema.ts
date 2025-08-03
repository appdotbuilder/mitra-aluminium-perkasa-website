
import { serial, text, pgTable, timestamp, numeric, integer, boolean, pgEnum } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Enums
export const languageEnum = pgEnum('language', ['id', 'en']);
export const contactStatusEnum = pgEnum('contact_status', ['new', 'read', 'replied']);

// Product categories table
export const productCategoriesTable = pgTable('product_categories', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  name_id: text('name_id').notNull(),
  name_en: text('name_en').notNull(),
  description_id: text('description_id'),
  description_en: text('description_en'),
  sort_order: integer('sort_order').notNull().default(0),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Products table
export const productsTable = pgTable('products', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  name_id: text('name_id').notNull(),
  name_en: text('name_en').notNull(),
  description_id: text('description_id').notNull(),
  description_en: text('description_en').notNull(),
  specifications_id: text('specifications_id').notNull(),
  specifications_en: text('specifications_en').notNull(),
  price: numeric('price', { precision: 12, scale: 2 }),
  price_range_min: numeric('price_range_min', { precision: 12, scale: 2 }),
  price_range_max: numeric('price_range_max', { precision: 12, scale: 2 }),
  currency: text('currency').notNull().default('IDR'),
  is_ready_to_install: boolean('is_ready_to_install').notNull().default(false),
  is_custom_only: boolean('is_custom_only').notNull().default(false),
  featured: boolean('featured').notNull().default(false),
  category_id: integer('category_id').notNull(),
  sort_order: integer('sort_order').notNull().default(0),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Product images table
export const productImagesTable = pgTable('product_images', {
  id: serial('id').primaryKey(),
  product_id: integer('product_id').notNull(),
  image_url: text('image_url').notNull(),
  alt_text_id: text('alt_text_id'),
  alt_text_en: text('alt_text_en'),
  is_primary: boolean('is_primary').notNull().default(false),
  sort_order: integer('sort_order').notNull().default(0),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Services table
export const servicesTable = pgTable('services', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  title_id: text('title_id').notNull(),
  title_en: text('title_en').notNull(),
  description_id: text('description_id').notNull(),
  description_en: text('description_en').notNull(),
  content_id: text('content_id').notNull(),
  content_en: text('content_en').notNull(),
  image_url: text('image_url').notNull(),
  featured: boolean('featured').notNull().default(false),
  sort_order: integer('sort_order').notNull().default(0),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Portfolio projects table
export const portfolioProjectsTable = pgTable('portfolio_projects', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  title_id: text('title_id').notNull(),
  title_en: text('title_en').notNull(),
  description_id: text('description_id').notNull(),
  description_en: text('description_en').notNull(),
  case_study_id: text('case_study_id').notNull(),
  case_study_en: text('case_study_en').notNull(),
  location: text('location'),
  completion_date: timestamp('completion_date'),
  client_name: text('client_name'),
  featured: boolean('featured').notNull().default(false),
  sort_order: integer('sort_order').notNull().default(0),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Portfolio images table
export const portfolioImagesTable = pgTable('portfolio_images', {
  id: serial('id').primaryKey(),
  project_id: integer('project_id').notNull(),
  image_url: text('image_url').notNull(),
  alt_text_id: text('alt_text_id'),
  alt_text_en: text('alt_text_en'),
  is_primary: boolean('is_primary').notNull().default(false),
  sort_order: integer('sort_order').notNull().default(0),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Testimonials table
export const testimonialsTable = pgTable('testimonials', {
  id: serial('id').primaryKey(),
  client_name: text('client_name').notNull(),
  client_company: text('client_company'),
  content_id: text('content_id').notNull(),
  content_en: text('content_en').notNull(),
  rating: integer('rating').notNull(),
  featured: boolean('featured').notNull().default(false),
  sort_order: integer('sort_order').notNull().default(0),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// FAQs table
export const faqsTable = pgTable('faqs', {
  id: serial('id').primaryKey(),
  question_id: text('question_id').notNull(),
  question_en: text('question_en').notNull(),
  answer_id: text('answer_id').notNull(),
  answer_en: text('answer_en').notNull(),
  service_id: integer('service_id'),
  sort_order: integer('sort_order').notNull().default(0),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Contact forms table
export const contactFormsTable = pgTable('contact_forms', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  phone: text('phone'),
  subject: text('subject').notNull(),
  message: text('message').notNull(),
  language: languageEnum('language').notNull(),
  status: contactStatusEnum('status').notNull().default('new'),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Relations
export const productCategoriesRelations = relations(productCategoriesTable, ({ many }) => ({
  products: many(productsTable),
}));

export const productsRelations = relations(productsTable, ({ one, many }) => ({
  category: one(productCategoriesTable, {
    fields: [productsTable.category_id],
    references: [productCategoriesTable.id],
  }),
  images: many(productImagesTable),
}));

export const productImagesRelations = relations(productImagesTable, ({ one }) => ({
  product: one(productsTable, {
    fields: [productImagesTable.product_id],
    references: [productsTable.id],
  }),
}));

export const portfolioProjectsRelations = relations(portfolioProjectsTable, ({ many }) => ({
  images: many(portfolioImagesTable),
}));

export const portfolioImagesRelations = relations(portfolioImagesTable, ({ one }) => ({
  project: one(portfolioProjectsTable, {
    fields: [portfolioImagesTable.project_id],
    references: [portfolioProjectsTable.id],
  }),
}));

export const servicesRelations = relations(servicesTable, ({ many }) => ({
  faqs: many(faqsTable),
}));

export const faqsRelations = relations(faqsTable, ({ one }) => ({
  service: one(servicesTable, {
    fields: [faqsTable.service_id],
    references: [servicesTable.id],
  }),
}));

// Export all tables
export const tables = {
  productCategories: productCategoriesTable,
  products: productsTable,
  productImages: productImagesTable,
  services: servicesTable,
  portfolioProjects: portfolioProjectsTable,
  portfolioImages: portfolioImagesTable,
  testimonials: testimonialsTable,
  faqs: faqsTable,
  contactForms: contactFormsTable,
};
