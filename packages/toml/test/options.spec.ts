import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

import { format } from 'prettier'

import { prettierOptionsDefinitions } from '../src/options.js'

import TomlPlugin from 'prettier-plugin-toml'

const formatToml = (
  code: string,
  options: Parameters<typeof format>[1] = {},
): Promise<string> =>
  format(code, {
    filepath: 'foo.toml',
    parser: 'toml',
    plugins: [TomlPlugin],
    ...options,
  })

describe('prettier core options', () => {
  it('should respect `singleQuote` only for strings that are valid literal strings', async () => {
    const input = [
      'plain = "value"',
      String.raw`escaped = "line\nbreak"`,
      "single = 'value'",
      '',
    ].join('\n')

    await expect(formatToml(input, { singleQuote: true })).resolves.toBe(
      [
        "plain = 'value'",
        String.raw`escaped = "line\nbreak"`,
        "single = 'value'",
        '',
      ].join('\n'),
    )
  })

  it('should map `bracketSpacing` to inline table spacing', async () => {
    await expect(
      formatToml('table = { a = 1, b = 2 }\n', { bracketSpacing: false }),
    ).resolves.toBe('table = {a = 1, b = 2}\n')
  })

  it('should not wrap lines when `printWidth` is wider than tombi supports', async () => {
    const input = `a = [${'1, '.repeat(100)}1]\n`
    // The user's Tombi configuration could set a `line-width`, so use another.
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tombi-print-width-'))
    fs.writeFileSync(path.join(dir, 'tombi.toml'), '')
    const filepath = path.join(dir, 'a.toml')

    try {
      await expect(
        formatToml(input, { filepath, printWidth: 1000 }),
      ).resolves.toBe(input)
    } finally {
      fs.rmSync(dir, { force: true, recursive: true })
    }
  })

  it('should allow overriding the inherited quote style', async () => {
    await expect(
      formatToml('value = "text"\n', {
        singleQuote: true,
        stringQuoteStyle: 'double',
      }),
    ).resolves.toBe('value = "text"\n')
  })
})

describe('plugin options', () => {
  it('should not declare defaults so the discovered config can supply them', () => {
    for (const definition of Object.values(prettierOptionsDefinitions)) {
      expect(definition).not.toHaveProperty('default')
    }
  })
})
