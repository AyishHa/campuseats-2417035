// Pure countdown formatter for the daily special feature (no React, no Firebase).
export function formatCountdown(endsAt, now = Date.now()) {
  const endMs = typeof endsAt?.toMillis === 'function' ? endsAt.toMillis() : Number(endsAt)
  if (!Number.isFinite(endMs) || endMs <= now) {
    return 'Ended'
  }
  const seconds = Math.ceil((endMs - now) / 1000)
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map((value) => String(value).padStart(2, '0'))
    .join(':')
}
