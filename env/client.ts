import { createEnv } from '@t3-oss/env-nextjs'
import { z } from 'zod'

export const clientEnv = createEnv({
  client: {
    NEXT_PUBLIC_APP_URL: z
      .url({ protocol: /^https?$/, abort: true })
      .refine((value) => {
        const { username, password } = new URL(value)
        return !username && !password
      })
      .optional(),
  },
  runtimeEnv: {
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  },
  emptyStringAsUndefined: true,
  onValidationError: () => {
    throw new Error('NEXT_PUBLIC_APP_URL must be an HTTP(S) URL without credentials.')
  },
})
