import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'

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
  const filter = bases ? ['--not', ...bases.split('\n')] : [`--grep=^\\[ST-${number}\\] `]
  return !git('rev-list', '--max-count=1', '--no-merges', 'HEAD', ...filter)
}

const ticketTitle = ({ header }) => {
  const branch = git('branch', '--show-current')
  const ticket = /^st-([1-9]\d*)$/.exec(branch)
  if (!ticket || existsSync(git('rev-parse', '--git-path', 'MERGE_HEAD')) || !isFirstCommit(ticket[1])) return [true]

  const prefix = `[ST-${ticket[1]}] `
  const valid = header?.startsWith(prefix) && header.slice(prefix.length).trim().length > 0
  return [valid, `First commit on ${branch} must use the issue title, e.g. "${prefix}Ajouter la recherche".`]
}

export default {
  defaultIgnores: false,
  plugins: [{ rules: { 'ticket-title': ticketTitle } }],
  rules: { 'ticket-title': [2, 'always'] },
}
