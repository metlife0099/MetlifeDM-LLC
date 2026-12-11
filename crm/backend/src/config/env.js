import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const emptyToUndefined = (value) => (
  typeof value === 'string' && value.trim() === '' ? undefined : value
);

const booleanFromEnv = (defaultValue) => z.preprocess(
  emptyToUndefined,
  z.enum(['true', 'false']).optional().default(String(defaultValue))
).transform((value) => value === 'true');

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'staging', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(5100),
  API_PREFIX: z.string().trim().regex(/^\/[a-z0-9-]+$/i).default('/api'),
  API_VERSION: z.string().trim().regex(/^v\d+$/).default('v1'),
  TRUST_PROXY: z.coerce.number().int().min(0).default(1),
  MONGO_URI: z.string().trim().min(1),
  MONGO_DB_NAME: z.string().trim().min(1).default('metlifedm_crm_dev'),
  CRM_FRONTEND_URL: z.string().url().default('http://localhost:5175'),
  CRM_ADMIN_URL: z.string().url().default('http://localhost:5176'),
  CORS_ORIGINS: z.string().trim().min(1),
  JWT_ACCESS_SECRET: z.string().min(32),
  JWT_REFRESH_SECRET: z.string().min(32),
  JWT_ACCESS_EXPIRES: z.string().trim().default('15m'),
  JWT_REFRESH_EXPIRES: z.string().trim().default('7d'),
  COOKIE_SECRET: z.string().min(32),
  COOKIE_DOMAIN: z.preprocess(emptyToUndefined, z.string().trim().min(1).optional()),
  COOKIE_SECURE: booleanFromEnv(false),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().int().positive().default(900000),
  RATE_LIMIT_MAX: z.coerce.number().int().positive().default(300),
  CLOUDINARY_CLOUD_NAME: z.preprocess(emptyToUndefined, z.string().optional()),
  CLOUDINARY_API_KEY: z.preprocess(emptyToUndefined, z.string().optional()),
  CLOUDINARY_API_SECRET: z.preprocess(emptyToUndefined, z.string().optional()),
  BREVO_API_KEY: z.preprocess(emptyToUndefined, z.string().optional()),
  MAIL_FROM_NAME: z.string().trim().default('MetlifeDM LLC CRM'),
  MAIL_FROM_ADDRESS: z.preprocess(emptyToUndefined, z.string().email().optional()),
}).superRefine((values, context) => {
  if (values.NODE_ENV === 'production' && !values.COOKIE_SECURE) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['COOKIE_SECURE'],
      message: 'COOKIE_SECURE must be true in production',
    });
  }
  if (values.JWT_ACCESS_SECRET === values.JWT_REFRESH_SECRET) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['JWT_REFRESH_SECRET'],
      message: 'Access and refresh token secrets must be different',
    });
  }
});

export const parseEnvironment = (source = process.env) => {
  const result = envSchema.safeParse(source);
  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `${issue.path.join('.') || 'environment'}: ${issue.message}`)
      .join('; ');
    throw new Error(`Invalid CRM environment configuration: ${details}`);
  }

  const values = result.data;
  const allowedOrigins = [...new Set(
    values.CORS_ORIGINS.split(',').map((origin) => origin.trim().replace(/\/$/, '')).filter(Boolean)
  )];

  return Object.freeze({
    env: values.NODE_ENV,
    isProduction: values.NODE_ENV === 'production',
    isTest: values.NODE_ENV === 'test',
    server: {
      port: values.PORT,
      apiPrefix: `${values.API_PREFIX}/${values.API_VERSION}`,
      trustProxy: values.TRUST_PROXY,
    },
    database: { uri: values.MONGO_URI, name: values.MONGO_DB_NAME },
    urls: { frontend: values.CRM_FRONTEND_URL, admin: values.CRM_ADMIN_URL },
    cors: { allowedOrigins },
    jwt: {
      accessSecret: values.JWT_ACCESS_SECRET,
      refreshSecret: values.JWT_REFRESH_SECRET,
      accessExpires: values.JWT_ACCESS_EXPIRES,
      refreshExpires: values.JWT_REFRESH_EXPIRES,
    },
    cookie: {
      secret: values.COOKIE_SECRET,
      domain: values.COOKIE_DOMAIN,
      secure: values.COOKIE_SECURE,
    },
    rateLimit: { windowMs: values.RATE_LIMIT_WINDOW_MS, max: values.RATE_LIMIT_MAX },
    integrations: {
      cloudinary: {
        cloudName: values.CLOUDINARY_CLOUD_NAME,
        apiKey: values.CLOUDINARY_API_KEY,
        apiSecret: values.CLOUDINARY_API_SECRET,
      },
      brevoApiKey: values.BREVO_API_KEY,
      mail: { fromName: values.MAIL_FROM_NAME, fromAddress: values.MAIL_FROM_ADDRESS },
    },
  });
};

export const config = parseEnvironment();
export default config;
