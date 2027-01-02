import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import process from 'node:process'

import { isTicketTitle } from './scripts/ticket-title.js'

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()

const isFirstCommit = (number) => {
  // A fork can start from upstream/main while its local main is still behind.
  const bases = git(
    'for-each-ref',
    '--format=%(objectname)',
    'refs/heads/main',
    'refs/remotes/origin/main',
    'refs/remotes/upstream/main',
  )
  // Single-branch clones may only have the ticket branch.
  const filter = bases ? ['--not', ...bases.split('\n')] : [`--grep=^.*: \\[ST-${number}\\] `]
  return !git('rev-list', '--max-count=1', '--no-merges', 'HEAD', ...filter)
}

const ticketTitle = ({ header }) => {
  // PR checkouts use a detached HEAD. Always check the PR title, even after follow-up commits.
  const headRef = process.env.GITHUB_HEAD_REF
  const branch = headRef || git('branch', '--show-current')
  const ticket = /^st-([1-9]\d*)$/.exec(branch)
  if (!ticket) return [true]
  if (!headRef && (existsSync(git('rev-parse', '--git-path', 'MERGE_HEAD')) || !isFirstCommit(ticket[1]))) return [true]

  return [
    isTicketTitle(header, ticket[1]),
    `Use a conventional prefix and the issue title on ${branch}, e.g. "feat: [ST-${ticket[1]}] Ajouter la recherche".`,
  ]
}

export default {
  defaultIgnores: false,
  plugins: [{ rules: { 'ticket-title': ticketTitle } }],
  rules: { 'ticket-title': [2, 'always'] },
}
