import assert from 'node:assert/strict'
import test from 'node:test'
import { hasReachedVideoEnd, hasReadAllPages } from '../shared/study-evidence.js'

test('PDF evidence counts distinct pages within the document', () => {
  assert.equal(hasReadAllPages([3, 1, 2], 3), true)
  assert.equal(hasReadAllPages([1, 3], 3), false)
  assert.equal(hasReadAllPages([1, 1, 3], 3), false)
  assert.equal(hasReadAllPages([1, 2, 4], 3), false)
})

test('video evidence accepts reaching the end without recording earlier playback', () => {
  assert.equal(hasReachedVideoEnd({ videoEndPosition: 8 }, 8), true)
  assert.equal(hasReachedVideoEnd({ videoEndPosition: 7.99 }, 8), true)
  assert.equal(hasReachedVideoEnd({}, 8), false)
  for (const position of [null, '8', Infinity, NaN, -1, 7, 9]) {
    assert.equal(hasReachedVideoEnd({ videoEndPosition: position }, 8), false)
  }
  assert.equal(hasReachedVideoEnd({ videoEndPosition: 0 }, 0), false)
})

test('saved video ranges remain valid when a recorded segment reaches the end', () => {
  assert.equal(hasReachedVideoEnd({ videoRanges: [[0, 8]] }, 8), true)
  assert.equal(hasReachedVideoEnd({ videoRanges: [[0, 2], [7, 8]] }, 8), true)
  assert.equal(hasReachedVideoEnd({ videoRanges: [[0, 7]] }, 8), false)
  assert.equal(hasReachedVideoEnd({ videoRanges: [[8, 8], [-1, 8], [9, 8]] }, 8), false)
})
