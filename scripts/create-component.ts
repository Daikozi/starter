import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import { format, resolveConfig } from 'prettier'

const groups = new Map([
  ['pages', 'Pages'],
  ['container', 'Container'],
  ['presentationals', 'Presentationals'],
  ['designSystem', 'Design System'],
])

const usage = `pnpm component <${[...groups.keys()].join('|')}> <Name> [--styles] [--schema] [--utils]`

export const createComponent = async (args: string[], root: string): Promise<string> => {
  const { positionals, values } = parseArgs({
    args,
    allowPositionals: true,
    options: { styles: { type: 'boolean' }, schema: { type: 'boolean' }, utils: { type: 'boolean' } },
  })
  const [category, name] = positionals
  const group = groups.get(category)
  if (!group || positionals.length !== 2) throw new Error(usage)
  if (
    !/^[A-Z][A-Za-z0-9]*$/.test(name) ||
    ['Default', 'FC'].includes(name) ||
    /^(CON|PRN|AUX|NUL|COM\d|LPT\d)$/i.test(name)
  ) {
    throw new Error('Use a non-reserved PascalCase component name, e.g. UserCard.')
  }

  const page = category === 'pages'
  const key = name[0].toLowerCase() + name.slice(1)
  const files: Record<string, string> = {}
  const imports = [`import { ${key}Content } from './${name}.content'`]
  let text = 'label'
  if (values.schema) {
    files['schema.ts'] = `export const isValidLabel = (label: string): boolean => label.trim().length > 0`
    imports.push(`import { isValidLabel } from './${name}.schema'`)
    text = `isValidLabel(label) ? label : ${key}Content.label`
  }
  if (values.utils) {
    files['utils.ts'] = `export const normalizeLabel = (label: string): string => label.trim().replace(/\\s+/g, ' ')`
    imports.push(`import { normalizeLabel } from './${name}.utils'`)
    text = `normalizeLabel(${text})`
  }
  if (values.styles) {
    files['styles.ts'] = `export const ${key}Styles = { root: 'wrap-break-word' }`
    imports.push(`import { ${key}Styles } from './${name}.styles'`)
  }
  const style = values.styles ? ` className={${key}Styles.root}` : ''
  const markup = page ? `<main${style}><h1>{${text}}</h1></main>` : `<span${style}>{${text}}</span>`

  files['content.ts'] = `export const ${key}Content = { label: '${name}' }`
  files.tsx = `import { FC } from 'react'
    ${imports.join('\n')}

    type ${name}Props = { label?: string }

    export const ${name}: FC<${name}Props> = ({ label = ${key}Content.label }) => (${markup})`
  files['stories.tsx'] = `import preview from '@/.storybook/preview'
    import { ${name} } from './${name}'

    const meta = preview.meta({
      title: '${group}/${name}',
      component: ${name},
      parameters: { layout: '${page ? 'fullscreen' : 'centered'}' },
    })

    export const Default = meta.story({})`
  files['test.tsx'] = `import { screen } from '@testing-library/react'
    import { Default } from './${name}.stories'

    it('displays the default label', async () => {
      await Default.run()
      expect(screen.${page ? `getByRole('heading', { level: 1, name: '${name}' })` : `getByText('${name}')`}).toBeVisible()
    })`

  const directory = join(root, 'components', category, name)
  const config = await resolveConfig(import.meta.filename)
  // Format everything before creating the directory. A concurrent generator cannot claim it twice.
  const output = await Promise.all(
    Object.entries(files).map(async ([suffix, source]) => {
      const filepath = join(directory, `${name}.${suffix}`)
      return { filepath, code: await format(source, { ...config, filepath }) }
    }),
  )
  await mkdir(join(root, 'components', category), { recursive: true })
  try {
    await mkdir(directory)
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'EEXIST') {
      throw new Error(`Component already exists: ${directory}`, { cause: error })
    }
    throw error
  }
  for (const { filepath, code } of output) await writeFile(filepath, code, { flag: 'wx' })
  return directory
}

if (import.meta.main) {
  try {
    const args = process.argv.slice(2)
    if (args.includes('--help')) process.stdout.write(`${usage}\n`)
    else process.stdout.write(`Created ${await createComponent(args, process.cwd())}\n`)
  } catch (error) {
    process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`)
    process.exitCode = 1
  }
}
