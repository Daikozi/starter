import { createComponent } from '@/scripts/create-component'
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const workspace = async (): Promise<string> => {
  const root = await mkdtemp(join(tmpdir(), 'starter-component-'))
  onTestFinished(() => rm(root, { recursive: true, force: true }))
  return root
}

describe('component generator', () => {
  it.each([
    ['pages', 'Pages'],
    ['container', 'Container'],
    ['presentationals', 'Presentationals'],
    ['designSystem', 'Design System'],
  ])('creates a component and a portable story in %s', async (category, group) => {
    const root = await workspace()
    const dir = await createComponent([category, 'UserCard'], root)
    expect(dir).toBe(join(root, 'components', category, 'UserCard'))
    expect((await readdir(dir)).sort()).toEqual([
      'UserCard.content.ts',
      'UserCard.stories.tsx',
      'UserCard.test.tsx',
      'UserCard.tsx',
    ])
    const story = await readFile(join(dir, 'UserCard.stories.tsx'), 'utf8')
    expect(story).toContain(`title: '${group}/UserCard'`)
    expect(story).toContain('export const Default = meta.story(')
    const test = await readFile(join(dir, 'UserCard.test.tsx'), 'utf8')
    expect(test).toContain("from './UserCard.stories'")
    expect(test).toContain('await Default.run()')
    expect(test).not.toContain("from './UserCard'")
  })

  it('imports all requested modules and never overwrites an existing component', async () => {
    const root = await workspace()
    const args = ['container', 'UserCard', '--schema', '--styles', '--utils']
    const dir = await createComponent(args, root)
    const path = join(dir, 'UserCard.tsx')
    const component = await readFile(path, 'utf8')
    for (const suffix of ['styles', 'schema', 'utils']) {
      expect(component).toContain(`from './UserCard.${suffix}'`)
      expect(await readFile(join(dir, `UserCard.${suffix}.ts`), 'utf8')).not.toBe('')
    }
    await writeFile(path, 'custom code')
    await expect(createComponent(args, root)).rejects.toThrow('already exists')
    expect(await readFile(path, 'utf8')).toBe('custom code')
  })

  it.each([
    ['pages'],
    ['unknown', 'Home'],
    ['../pages', 'Home'],
    ['pages', '../Home'],
    ['pages', 'userCard'],
    ['pages', 'User-Card'],
    ['pages', 'Default'],
    ['pages', 'UserCard', '--unknown'],
    ['pages', 'UserCard', 'extra'],
  ])('rejects invalid arguments without writing any files (%s %s)', async (...args) => {
    const root = await workspace()
    await expect(createComponent(args, root)).rejects.toThrow()
    expect(await readdir(root)).toEqual([])
  })
})
