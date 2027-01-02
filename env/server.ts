import { createEnv } from '@t3-oss/env-nextjs'
import { z } from 'zod'

const databaseEnabled = process.env.DATABASE_ENABLED === 'true'

export const serverEnv = createEnv({
  server: {
    DATABASE_ENABLED: z.stringbool({ truthy: ['true'], falsy: ['false'], case: 'sensitive' }).default(false),
    DATABASE_URL: databaseEnabled ? z.url({ protocol: /^postgres(ql)?$/, hostname: /.+/ }) : z.undefined(),
  },
  runtimeEnv: {
    DATABASE_ENABLED: process.env.DATABASE_ENABLED,
    DATABASE_URL: databaseEnabled ? process.env.DATABASE_URL : undefined,
  },
  emptyStringAsUndefined: true,
  onValidationError: ([issue]) => {
    throw new Error(
      issue.path?.[0] === 'DATABASE_URL'
        ? 'DATABASE_URL must be a PostgreSQL URL when DATABASE_ENABLED is true.'
        : 'DATABASE_ENABLED must be true or false.',
    )
  },
})
