import { z } from "zod";

export const METRICS = ["download", "affiliate_click", "tool_use", "shop_interest"] as const;

export const eventSchema = z.object({
  metric: z.enum(METRICS),
  group: z.string().regex(/^[a-z0-9_-]{0,40}$/),
  /** Solo rutas propias: sin dominio, query ni fragmento (así no entra ningún dato personal). */
  page: z.string().regex(/^\/[a-z0-9/_-]{0,120}$/),
});

export const leadSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(200),
  consent: z.literal(true),
  locale: z.enum(["es", "en"]),
  source: z.string().regex(/^\/[a-z0-9/_-]{0,120}$/),
});
