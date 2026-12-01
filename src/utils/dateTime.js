// Open-Meteo returns local wall-clock strings (e.g. "2026-11-27T14:00") when timezone=auto.
// Parsing parts directly avoids shifting times into the browser's local timezone.

function parseLocalIsoParts(isoString) {
  if (!isoString || typeof isoString !== 'string') return null;
  const match = isoString.match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/);
  if (!match) return null;
  return {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
    hour: match[4] !== undefined ? Number(match[4]) : 0,
    minute: match[5] !== undefined ? Number(match[5]) : 0,
  };
}

export function formatWallClockTime(isoString) {
  const parts = parseLocalIsoParts(isoString);
  if (!parts) return 'Not available';
  const date = new Date(Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute));
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'UTC',
  }).format(date);
}

export function formatHourLabel(isoString) {
  const parts = parseLocalIsoParts(isoString);
  if (!parts) return '—';
  const date = new Date(Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute));
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatDayEntry(dateStr, index) {
  const parts = parseLocalIsoParts(dateStr);
  if (!parts) {
    return { dayName: '—', dateLabel: '' };
  }
  const date = new Date(Date.UTC(parts.year, parts.month - 1, parts.day));
  const dayName =
    index === 0
      ? 'Today'
      : new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'UTC' }).format(date);
  const dateLabel = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);

  return { dayName, dateLabel };
}

export function formatLocationCurrentTime(timezone) {
  if (!timezone) return null;
  try {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      timeZone: timezone,
    }).format(new Date());
  } catch {
    return null;
  }
}

export function formatUpdatedTimestamp(timestamp) {
  if (!timestamp) return '';
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(timestamp));
}

export function getHourKey(isoString) {
  if (!isoString || typeof isoString !== 'string') return '';
  return isoString.slice(0, 13); // "YYYY-MM-DDTHH"
}
