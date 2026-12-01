export function WeatherIcon({ iconType, isDay = 1, size = 32, label }) {
  const isDecorative = !label;
  const commonProps = {
    width: size,
    height: size,
    viewBox: '0 0 64 64',
    fill: 'none',
    className: 'weather-icon',
    role: isDecorative ? undefined : 'img',
    'aria-hidden': isDecorative ? 'true' : undefined,
    'aria-label': isDecorative ? undefined : label,
  };

  if (iconType === 'clear') {
    if (isDay === 0) {
      return (
        <svg {...commonProps}>
          <path
            d="M42.5 39.2A16.5 16.5 0 0 1 24.8 21.5a16.6 16.6 0 0 1 1.6-7.1A18 18 0 1 0 49.6 37.6a16.6 16.6 0 0 1-7.1 1.6Z"
            fill="#64748B"
            stroke="#475569"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    }
    return (
      <svg {...commonProps}>
        <circle cx="32" cy="32" r="12" fill="#F59E0B" />
        <g stroke="#F59E0B" strokeWidth="3" strokeLinecap="round">
          <line x1="32" y1="8" x2="32" y2="14" />
          <line x1="32" y1="50" x2="32" y2="56" />
          <line x1="8" y1="32" x2="14" y2="32" />
          <line x1="50" y1="32" x2="56" y2="32" />
          <line x1="15" y1="15" x2="19.5" y2="19.5" />
          <line x1="44.5" y1="44.5" x2="49" y2="49" />
          <line x1="49" y1="15" x2="44.5" y2="19.5" />
          <line x1="19.5" y1="44.5" x2="15" y2="49" />
        </g>
      </svg>
    );
  }

  if (iconType === 'mainly-clear' || iconType === 'partly-cloudy') {
    return (
      <svg {...commonProps}>
        {isDay === 0 ? (
          <path
            d="M27 14a11 11 0 0 0 12 12 11 11 0 1 1-12-12Z"
            fill="#94A3B8"
          />
        ) : (
          <>
            <circle cx="24" cy="24" r="9.5" fill="#F59E0B" />
            <g stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round">
              <line x1="24" y1="8" x2="24" y2="11.5" />
              <line x1="8" y1="24" x2="11.5" y2="24" />
              <line x1="12.7" y1="12.7" x2="15.2" y2="15.2" />
              <line x1="35.3" y1="12.7" x2="32.8" y2="15.2" />
            </g>
          </>
        )}
        <path
          d="M22 47h24a9 9 0 0 0 1.3-17.9A11.5 11.5 0 0 0 25 27a9.5 9.5 0 0 0-3 20Z"
          fill="#E2E8F0"
          stroke="#64748B"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (iconType === 'overcast') {
    return (
      <svg {...commonProps}>
        <path
          d="M18 45h29a10 10 0 0 0 1.4-19.9A13 13 0 0 0 23.3 22 11 11 0 0 0 18 45Z"
          fill="#CBD5E1"
          stroke="#64748B"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (iconType === 'fog') {
    return (
      <svg {...commonProps}>
        <path
          d="M18 35h28a8.5 8.5 0 0 0 1.2-16.9A11 11 0 0 0 26 16a9 9 0 0 0-8 19Z"
          fill="#E2E8F0"
          stroke="#64748B"
          strokeWidth="2.2"
        />
        <g stroke="#64748B" strokeWidth="3" strokeLinecap="round">
          <line x1="14" y1="42" x2="50" y2="42" />
          <line x1="18" y1="49" x2="46" y2="49" />
        </g>
      </svg>
    );
  }

  if (iconType === 'drizzle' || iconType === 'rain' || iconType === 'rain-heavy' || iconType === 'freezing-rain') {
    const heavy = iconType === 'rain-heavy';
    return (
      <svg {...commonProps}>
        <path
          d="M18 37h28a9 9 0 0 0 1.3-17.9A11.5 11.5 0 0 0 25 17a9.5 9.5 0 0 0-7 20Z"
          fill="#CBD5E1"
          stroke="#475569"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <g stroke={iconType === 'freezing-rain' ? '#0284C7' : '#2563EB'} strokeWidth="2.8" strokeLinecap="round">
          <line x1="23" y1="43" x2="20" y2="51" />
          <line x1="33" y1="43" x2="30" y2="53" />
          <line x1="43" y1="43" x2="40" y2="51" />
          {heavy && <line x1="28" y1="45" x2="25" y2="55" />}
        </g>
      </svg>
    );
  }

  if (iconType === 'snow' || iconType === 'snow-heavy') {
    return (
      <svg {...commonProps}>
        <path
          d="M18 37h28a9 9 0 0 0 1.3-17.9A11.5 11.5 0 0 0 25 17a9.5 9.5 0 0 0-7 20Z"
          fill="#E2E8F0"
          stroke="#64748B"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <g fill="#0284C7">
          <circle cx="22" cy="46" r="2.6" />
          <circle cx="32" cy="50" r="2.6" />
          <circle cx="42" cy="46" r="2.6" />
          {iconType === 'snow-heavy' && <circle cx="27" cy="54" r="2.4" />}
          {iconType === 'snow-heavy' && <circle cx="37" cy="54" r="2.4" />}
        </g>
      </svg>
    );
  }

  if (iconType === 'thunderstorm' || iconType === 'thunderstorm-hail') {
    return (
      <svg {...commonProps}>
        <path
          d="M18 36h28a9 9 0 0 0 1.3-17.9A11.5 11.5 0 0 0 25 16a9.5 9.5 0 0 0-7 20Z"
          fill="#94A3B8"
          stroke="#334155"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M34 37l-7 11h6l-3 10 11-13h-6l4-8h-5Z"
          fill="#F59E0B"
          stroke="#B45309"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {iconType === 'thunderstorm-hail' && (
          <g fill="#0284C7">
            <circle cx="20" cy="48" r="2.3" />
            <circle cx="44" cy="48" r="2.3" />
          </g>
        )}
      </svg>
    );
  }

  return (
    <svg {...commonProps}>
      <circle cx="32" cy="32" r="18" fill="#E2E8F0" stroke="#64748B" strokeWidth="2.5" />
      <path
        d="M27.5 26.5a4.8 4.8 0 0 1 9 1.7c0 3-4.5 4.2-4.5 7.3"
        stroke="#475569"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle cx="32" cy="42" r="1.8" fill="#475569" />
    </svg>
  );
}
