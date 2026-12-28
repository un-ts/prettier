import { format, type ParserOptions } from 'prettier'
import { type Node, ParseError } from 'sh-syntax'

import * as sh from 'prettier-plugin-sh'

test('fatal parse error with meaningful message', async () => {
  // eslint-disable-next-line vitest/valid-expect
  const { rejects } = expect(
    format(`echo )`, {
      filepath: 'broken.sh',
      plugins: [sh],
    }),
  )
  await rejects.toThrow(ParseError)
  await rejects.toThrow(
    'a command can only contain words and redirects; encountered `)`',
  )
})

test('`ShSyntaxParseError` exposes the message and a 1-based location', async () => {
  const cause = await Promise.resolve(
    sh.parsers.sh.parse('  if true; then\n', {
      filepath: 'broken.sh',
    } as ParserOptions<Node>),
  ).catch((err: unknown) => err as ParseError)

  expect(cause).toBeInstanceOf(ParseError)

  const error = new sh.ShSyntaxParseError(cause as ParseError)

  expect(error.message).toBe('`then` must be followed by a statement list')
  expect(error.loc).toEqual({ start: { column: 12, line: 1 } })
})
