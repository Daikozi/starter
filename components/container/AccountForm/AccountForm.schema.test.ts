import { AccountFormData, AccountFormInput, accountFormSchema } from './AccountForm.schema'

const account: AccountFormInput = { displayName: 'Zoé Martin', email: 'Zoe+work@example.org' }

it('normalizes the name and trims the email without changing its case', () => {
  const data: AccountFormData = accountFormSchema.parse({
    displayName: '  Zoe\u0301    Martin  ',
    email: '  Zoe+work@example.org  ',
    extra: 'ignored',
  })

  expect(data).toEqual(account)
})

it('reports both missing fields with translation keys', () => {
  expect(accountFormSchema.safeParse({}).error?.issues).toMatchObject([
    { path: ['displayName'], message: 'account.displayName.required' },
    { path: ['email'], message: 'account.email.required' },
  ])
})

it('rejects a malformed payload', () => {
  expect(accountFormSchema.safeParse(null).error?.issues).toMatchObject([{ path: [], message: 'account.invalid' }])
})

const emailAtLimit = `${'a'.repeat(64)}@${'b'.repeat(63)}.${'c'.repeat(63)}.${'d'.repeat(57)}.org`

it('accepts inclusive limits after normalization', () => {
  expect(emailAtLimit).toHaveLength(254)
  for (const displayName of ['A', 'a'.repeat(80)]) {
    expect(accountFormSchema.parse({ displayName: ` ${displayName} `, email: ` ${emailAtLimit} ` })).toEqual({
      displayName,
      email: emailAtLimit,
    })
  }
})

it.each([
  ['displayName', null, 'required'],
  ['displayName', '   ', 'required'],
  ['displayName', 42, 'invalid'],
  ['displayName', [], 'invalid'],
  ['displayName', 'a'.repeat(81), 'tooLong'],
  ['email', null, 'required'],
  ['email', '  ', 'required'],
  ['email', [], 'invalid'],
  ['email', 'missing-domain@', 'invalid'],
  ['email', 'zoe martin@example.org', 'invalid'],
  ['email', `${emailAtLimit}s`, 'tooLong'],
] as const)('rejects %s with value %j as %s', (field, value, reason) => {
  const result = accountFormSchema.safeParse({ ...account, [field]: value })

  expect(result.error?.issues).toMatchObject([{ path: [field], message: `account.${field}.${reason}` }])
})
