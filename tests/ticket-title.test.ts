import { isTicketTitle } from '@/scripts/ticket-title.js'

describe('ticket titles', () => {
  it.each(['fix', 'feat', 'feat!', 'docs', 'chore', 'test', 'ci', 'refactor'])(
    'accepts %s with the issue title',
    (type) => {
      expect(isTicketTitle(`${type}: [ST-42] Améliorer la recherche`, '42')).toBe(true)
    },
  )

  it.each([
    '[ST-42] Ajouter la recherche',
    'fit: [ST-42] Ajouter la recherche',
    'feat: Ajouter la recherche',
    'fix: [ST-420] Corriger la recherche',
    'feat!: [ST-42]   ',
    'feat: [ST-42]',
    'feat: [ST-042] Ajouter la recherche',
    'feat! [ST-42] Modifier la recherche',
  ])('rejects an invalid title on st-42: %s', (header) => {
    expect(isTicketTitle(header, '42')).toBe(false)
  })
})
