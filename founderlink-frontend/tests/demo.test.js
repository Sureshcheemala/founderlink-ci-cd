import test from 'node:test'
import assert from 'node:assert/strict'
import { startups, update } from '../demo/model.js'

test('funding is cumulative, bounded and leaves the reset data intact', () => {
  const first = startups[0]
  const remaining = first.goal - first.raised
  for (const amount of [0, -1, NaN, 1.5, remaining + 1]) assert.equal(update(first,amount),first)
  const filled = update(update(first,1),remaining - 1)
  assert.equal(filled.raised,first.goal)
  assert.equal(filled.invested,remaining)
  assert.equal(first.invested,undefined)
})

test('only pending invitations can receive a single response', () => {
  const first = startups[1]
  assert.equal(update(first,'Accepted'),first)
  const pending = update(first,'invite')
  assert.equal(update(pending,'invite'),pending)
  for (const outcome of ['Accepted','Declined']) {
    const done = update(pending,outcome)
    assert.equal(done.status,outcome)
    assert.equal(update(done,'invite'),done)
    assert.equal(update(done,'Accepted'),done)
  }
})
