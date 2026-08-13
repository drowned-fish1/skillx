import test from 'node:test'
import assert from 'node:assert/strict'
import { apply, parseSkillDocument } from '../index.js'

test('registers skillx with its packaged resources', () => {
  let registration
  apply({
    skills: {
      register(value) {
        registration = value
      },
    },
  })

  assert.equal(registration.name, 'skillx')
  assert.equal(registration.provider, 'skillx')
  assert.equal(registration.source, 'bundled')
  assert.deepEqual(registration.invocation, { modelInvocable: true, userInvocable: true })
  assert.equal(registration.resourceBase.kind, 'directory')
  assert.match(registration.content, /提示注入防护/)
  assert.doesNotMatch(registration.content, /^---/)
})

test('rejects a malformed packaged document', () => {
  assert.throws(
    () => parseSkillDocument('name: skillx'),
    /must contain YAML frontmatter/,
  )
  assert.throws(
    () => parseSkillDocument('---\nname: other\ndescription: no\n---\nbody\n'),
    /name must be "skillx"/,
  )
})
