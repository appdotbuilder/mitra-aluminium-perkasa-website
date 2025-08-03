
import { z } from 'zod';

// Language enum
export const languageSchema = z.enum(['id', 'en']);
export type Language = z.infer<typeof languageSchema>;

// Service schema
export const serviceSchema = z.object({
  id: z.number(),
  slug: z.string(),
  title_id: z.string(),
  title_en: z.string(),
  description_id: z.string(),
  description_en: z.string(),
  content_id: z.string(),
  content_en: z.string(),
  image_url: z.string(),
  featured: z.boolean(),
  sort_order: z.number().int(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Service = z.infer<typeof serviceSchema>;

// Product schema
export const productSchema = z.object({
  id: z.number(),
  slug: z.string(),
  name_id: z.string(),
  name_en: z.string(),
  description_id: z.string(),
  description_en: z.string(),
  specifications_id: z.string(),
  specifications_en: z.string(),
  price: z.number().nullable(),
  price_range_min: z.number().nullable(),
  price_range_max: z.number().nullable(),
  currency: z.string(),
  is_ready_to_install: z.boolean(),
  is_custom_only: z.boolean(),
  featured: z.boolean(),
  category_id: z.number(),
  sort_order: z.number().int(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Product = z.infer<typeof productSchema>;

// Product category schema
export const productCategorySchema = z.object({
  id: z.number(),
  slug: z.string(),
  name_id: z.string(),
  name_en: z.string(),
  description_id: z.string().nullable(),
  description_en: z.string().nullable(),
  sort_order: z.number().int(),
  created_at: z.coerce.date()
});

export type ProductCategory = z.infer<typeof productCategorySchema>;

// Product image schema
export const productImageSchema = z.object({
  id: z.number(),
  product_id: z.number(),
  image_url: z.string(),
  alt_text_id: z.string().nullable(),
  alt_text_en: z.string().nullable(),
  is_primary: z.boolean(),
  sort_order: z.number().int(),
  created_at: z.coerce.date()
});

export type ProductImage = z.infer<typeof productImageSchema>;

// Portfolio project schema
export const portfolioProjectSchema = z.object({
  id: z.number(),
  slug: z.string(),
  title_id: z.string(),
  title_en: z.string(),
  description_id: z.string(),
  description_en: z.string(),
  case_study_id: z.string(),
  case_study_en: z.string(),
  location: z.string().nullable(),
  completion_date: z.coerce.date().nullable(),
  client_name: z.string().nullable(),
  featured: z.boolean(),
  sort_order: z.number().int(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type PortfolioProject = z.infer<typeof portfolioProjectSchema>;

// Portfolio image schema
export const portfolioImageSchema = z.object({
  id: z.number(),
  project_id: z.number(),
  image_url: z.string(),
  alt_text_id: z.string().nullable(),
  alt_text_en: z.string().nullable(),
  is_primary: z.boolean(),
  sort_order: z.number().int(),
  created_at: z.coerce.date()
});

export type PortfolioImage = z.infer<typeof portfolioImageSchema>;

// Testimonial schema
export const testimonialSchema = z.object({
  id: z.number(),
  client_name: z.string(),
  client_company: z.string().nullable(),
  content_id: z.string(),
  content_en: z.string(),
  rating: z.number().int().min(1).max(5),
  featured: z.boolean(),
  sort_order: z.number().int(),
  created_at: z.coerce.date()
});

export type Testimonial = z.infer<typeof testimonialSchema>;

// FAQ schema
export const faqSchema = z.object({
  id: z.number(),
  question_id: z.string(),
  question_en: z.string(),
  answer_id: z.string(),
  answer_en: z.string(),
  service_id: z.number().nullable(),
  sort_order: z.number().int(),
  created_at: z.coerce.date()
});

export type FAQ = z.infer<typeof faqSchema>;

// Contact form schema
export const contactFormSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string(),
  phone: z.string().nullable(),
  subject: z.string(),
  message: z.string(),
  language: languageSchema,
  status: z.enum(['new', 'read', 'replied']),
  created_at: z.coerce.date()
});

export type ContactForm = z.infer<typeof contactFormSchema>;

// Input schemas
export const createContactFormInputSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  subject: z.string().min(1),
  message: z.string().min(1),
  language: languageSchema
});

export type CreateContactFormInput = z.infer<typeof createContactFormInputSchema>;

export const getProductsInputSchema = z.object({
  language: languageSchema,
  category_id: z.number().optional(),
  featured: z.boolean().optional(),
  is_ready_to_install: z.boolean().optional(),
  limit: z.number().int().positive().optional(),
  offset: z.number().int().nonnegative().optional()
});

export type GetProductsInput = z.infer<typeof getProductsInputSchema>;

export const getServicesInputSchema = z.object({
  language: languageSchema,
  featured: z.boolean().optional(),
  limit: z.number().int().positive().optional()
});

export type GetServicesInput = z.infer<typeof getServicesInputSchema>;

export const getPortfolioInputSchema = z.object({
  language: languageSchema,
  featured: z.boolean().optional(),
  limit: z.number().int().positive().optional(),
  offset: z.number().int().nonnegative().optional()
});

export type GetPortfolioInput = z.infer<typeof getPortfolioInputSchema>;

export const getProductBySlugInputSchema = z.object({
  slug: z.string(),
  language: languageSchema
});

export type GetProductBySlugInput = z.infer<typeof getProductBySlugInputSchema>;

export const getServiceBySlugInputSchema = z.object({
  slug: z.string(),
  language: languageSchema
});

export type GetServiceBySlugInput = z.infer<typeof getServiceBySlugInputSchema>;

export const getPortfolioBySlugInputSchema = z.object({
  slug: z.string(),
  language: languageSchema
});

export type GetPortfolioBySlugInput = z.infer<typeof getPortfolioBySlugInputSchema>;
