export function hasReachedVideoEnd(evidence, duration) {
  if (!Number.isFinite(duration) || duration <= 0) return false

  const tolerance = Math.min(0.35, duration / 10)
  const isAtEnd = position => Number.isFinite(position) && Math.abs(duration - position) <= tolerance
  if (isAtEnd(evidence?.videoEndPosition)) return true

  // Read progress saved by the earlier player, which stored playback intervals.
  return Array.isArray(evidence?.videoRanges) && evidence.videoRanges.some(range => (
    Array.isArray(range) && range.length === 2 && Number.isFinite(range[0])
    && range[0] >= 0 && range[0] < range[1] && isAtEnd(range[1])
  ))
}

export function hasReadAllPages(pages, total) {
  if (!Array.isArray(pages) || !Number.isInteger(total) || total <= 0 || pages.length !== total) return false
  const uniquePages = new Set(pages)
  return uniquePages.size === total && [...uniquePages].every((page) => Number.isInteger(page) && page >= 1 && page <= total)
}
