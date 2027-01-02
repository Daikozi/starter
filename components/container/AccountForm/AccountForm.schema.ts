import { z } from 'zod'

const trimmedText = (field: 'displayName' | 'email') =>
  z
    .string({
      error: ({ input }) => (input == null ? `account.${field}.required` : `account.${field}.invalid`),
    })
    .trim()

export const accountFormSchema = z.object(
  {
    displayName: trimmedText('displayName').pipe(
      z
        .string()
        .normalize()
        .overwrite((name) => name.replace(/\s+/g, ' '))
        .min(1, { error: 'account.displayName.required' })
        .max(80, { error: 'account.displayName.tooLong' }),
    ),
    email: trimmedText('email')
      .pipe(z.string().min(1, { error: 'account.email.required' }).max(254, { error: 'account.email.tooLong' }))
      .pipe(z.email({ error: 'account.email.invalid' })),
  },
  { error: 'account.invalid' },
)

export type AccountFormInput = z.input<typeof accountFormSchema>
export type AccountFormData = z.output<typeof accountFormSchema>
