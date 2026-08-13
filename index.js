/**
 * Install the packaged skillx instructions into DeepSeek Harness.
 *
 * The bundle intentionally ships plain ESM so GitHub installs need no build
 * script or install-time code execution.
 */

import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const SKILL_URL = new URL('./SKILL.md', import.meta.url)
const RESOURCE_DIRECTORY = fileURLToPath(new URL('./', import.meta.url))

/** Parse the controlled SKILL.md frontmatter used by this package. */
export function parseSkillDocument(document) {
  const normalized = document.replace(/^\uFEFF/, '')
  const match = normalized.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  if (!match) throw new Error('dsh-skillx: SKILL.md must contain YAML frontmatter')

  const frontmatter = match[1]
  const content = match[2]
  const name = frontmatter.match(/^name:\s*(.+?)\s*$/m)?.[1]
  const description = frontmatter.match(/^description:\s*(.+?)\s*$/m)?.[1]
  if (name !== 'skillx') throw new Error('dsh-skillx: SKILL.md name must be "skillx"')
  if (!description) throw new Error('dsh-skillx: SKILL.md requires a description')
  if (!content.trim()) throw new Error('dsh-skillx: SKILL.md requires an instruction body')

  return { name, description, content }
}

const packagedSkill = parseSkillDocument(readFileSync(SKILL_URL, 'utf8'))

/** Cordis plugin name. */
export const name = 'skillx'

/** DeepSeek Harness service required by this plugin. */
export const inject = ['skills']

/** Register skillx as a model- and user-invocable packaged skill. */
export function apply(ctx) {
  ctx.skills.register({
    ...packagedSkill,
    source: 'bundled',
    provider: 'skillx',
    invocation: { modelInvocable: true, userInvocable: true },
    resourceBase: { kind: 'directory', path: RESOURCE_DIRECTORY },
  })
}
