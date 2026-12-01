import assert from 'node:assert/strict'
import test from 'node:test'
import { hasReadAllPages, isVideoComplete, mergeVideoRanges, nextUnwatchedTime } from '../shared/study-evidence.js'

test('PDF evidence counts distinct pages within the document', () => {
  assert.equal(hasReadAllPages([3, 1, 2], 3), true)
  assert.equal(hasReadAllPages([1, 3], 3), false)
  assert.equal(hasReadAllPages([1, 1, 3], 3), false)
  assert.equal(hasReadAllPages([1, 2, 4], 3), false)
})

test('video evidence merges overlapping playback and detects skipped sections', () => {
  assert.deepEqual(mergeVideoRanges([[5, 8], [0, 3], [2, 5]]), [[0, 8]])
  assert.equal(isVideoComplete([[0, 4], [3, 8]], 8), true)
  assert.equal(isVideoComplete([[7, 8]], 8), false)
  assert.equal(nextUnwatchedTime([[0, 2], [6, 8]], 8), 2)
  assert.equal(isVideoComplete([[0, 2], [2.25, 5], [5.25, 8]], 8), false)
  assert.equal(isVideoComplete([[0, 7.99]], 8), true)
})
