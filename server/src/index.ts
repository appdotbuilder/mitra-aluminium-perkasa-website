
import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';

// Import schemas
import { 
  getProductsInputSchema,
  getProductBySlugInputSchema,
  languageSchema,
  getServicesInputSchema,
  getServiceBySlugInputSchema,
  getPortfolioInputSchema,
  getPortfolioBySlugInputSchema,
  createContactFormInputSchema
} from './schema';

// Import handlers
import { getProducts } from './handlers/get_products';
import { getProductBySlug } from './handlers/get_product_by_slug';
import { getProductCategories } from './handlers/get_product_categories';
import { getServices } from './handlers/get_services';
import { getServiceBySlug } from './handlers/get_service_by_slug';
import { getPortfolio } from './handlers/get_portfolio';
import { getPortfolioBySlug } from './handlers/get_portfolio_by_slug';
import { getTestimonials } from './handlers/get_testimonials';
import { getFAQs } from './handlers/get_faqs';
import { createContactForm } from './handlers/create_contact_form';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // Product routes
  getProducts: publicProcedure
    .input(getProductsInputSchema)
    .query(({ input }) => getProducts(input)),

  getProductBySlug: publicProcedure
    .input(getProductBySlugInputSchema)
    .query(({ input }) => getProductBySlug(input)),

  getProductCategories: publicProcedure
    .input(languageSchema)
    .query(({ input }) => getProductCategories(input)),

  // Service routes
  getServices: publicProcedure
    .input(getServicesInputSchema)
    .query(({ input }) => getServices(input)),

  getServiceBySlug: publicProcedure
    .input(getServiceBySlugInputSchema)
    .query(({ input }) => getServiceBySlug(input)),

  // Portfolio routes
  getPortfolio: publicProcedure
    .input(getPortfolioInputSchema)
    .query(({ input }) => getPortfolio(input)),

  getPortfolioBySlug: publicProcedure
    .input(getPortfolioBySlugInputSchema)
    .query(({ input }) => getPortfolioBySlug(input)),

  // Other routes
  getTestimonials: publicProcedure
    .input(languageSchema)
    .query(({ input }) => getTestimonials(input)),

  getFAQs: publicProcedure
    .input(languageSchema)
    .query(({ input }) => getFAQs(input)),

  // Contact form
  createContactForm: publicProcedure
    .input(createContactFormInputSchema)
    .mutation(({ input }) => createContactForm(input)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`TRPC server listening at port: ${port}`);
}

start();
