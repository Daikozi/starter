import { AxeBuilder } from '@axe-core/playwright'
import { Page, expect, test } from '@playwright/test'

export const expectAccessible = async (page: Page): Promise<void> => {
  const { violations, incomplete } = await new AxeBuilder({ page }).analyze()

  // Keep the selectors and remediation guidance without storing the page markup.
  const summarize = (rules: typeof violations) =>
    rules.flatMap(({ id, impact, help, helpUrl, nodes }) =>
      nodes.map(({ target, failureSummary }) => ({
        rule: id,
        impact,
        target,
        fix: failureSummary ?? help,
        helpUrl,
      })),
    )

  const findings = summarize(violations)
  await test.info().attach('axe-results.json', {
    body: JSON.stringify({ violations: findings, incomplete: summarize(incomplete) }, null, 2),
    contentType: 'application/json',
  })

  expect(findings, 'axe-core accessibility violations').toEqual([])
}
