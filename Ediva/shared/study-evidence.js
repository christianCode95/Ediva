const playbackTolerance = 0.35

export function mergeVideoRanges(ranges) {
  if (!Array.isArray(ranges)) return []
  const ordered = ranges
    .filter((range) => Array.isArray(range) && range.length === 2
      && Number.isFinite(range[0]) && Number.isFinite(range[1])
      && range[0] >= 0 && range[1] > range[0])
    .sort((first, second) => first[0] - second[0])
  const merged = []
  for (const [start, end] of ordered) {
    const previous = merged.at(-1)
    if (previous && start <= previous[1]) previous[1] = Math.max(previous[1], end)
    else merged.push([start, end])
  }
  return merged
}

export function nextUnwatchedTime(ranges, duration) {
  if (!Number.isFinite(duration) || duration <= 0) return 0
  let end = 0
  let missed = 0
  let firstGap = null
  for (const range of mergeVideoRanges(ranges)) {
    const start = Math.min(range[0], duration)
    if (start > end) {
      firstGap ??= end
      missed += start - end
    }
    end = Math.min(range[1], duration)
  }
  missed += duration - end
  return missed <= Math.min(playbackTolerance, duration / 10) ? null : firstGap ?? end
}

export function isVideoComplete(ranges, duration) {
  return nextUnwatchedTime(ranges, duration) === null
}

export function hasReadAllPages(pages, total) {
  if (!Array.isArray(pages) || !Number.isInteger(total) || total <= 0 || pages.length !== total) return false
  const uniquePages = new Set(pages)
  return uniquePages.size === total && [...uniquePages].every((page) => Number.isInteger(page) && page >= 1 && page <= total)
}
