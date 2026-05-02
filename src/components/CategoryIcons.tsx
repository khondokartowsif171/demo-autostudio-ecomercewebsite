export function TyreIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="3" />
      <circle cx="20" cy="20" r="9" stroke="currentColor" strokeWidth="2" opacity="0.6" />
      <circle cx="20" cy="20" r="3" fill="currentColor" opacity="0.8" />
      {[0, 72, 144, 216, 288].map((deg) => (
        <line key={deg} x1="20" y1="11" x2="20" y2="17" stroke="currentColor" strokeWidth="1.5" opacity="0.4"
          transform={`rotate(${deg} 20 20)`} />
      ))}
    </svg>
  );
}

export function BrakeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="3" />
      <circle cx="20" cy="20" r="8" fill="currentColor" opacity="0.25" />
      <circle cx="20" cy="20" r="5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 3" opacity="0.6" />
      <line x1="20" y1="4" x2="20" y2="8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="20" y1="32" x2="20" y2="36" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="4" y1="20" x2="8" y2="20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function BulbIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none">
      <path d="M16 32h8v3c0 1-.5 2-1.5 2.5-1 .5-3 .5-4 0-1-.5-1.5-1.5-1.5-2.5v-3z" fill="currentColor" opacity="0.2" />
      <path d="M14 18c0-3.3 2.7-6 6-6s6 2.7 6 6c0 2-1 3.7-2.5 4.8-.8.6-1.5 1.5-1.5 2.7V28h-4v-2.5c0-1.2-.7-2.1-1.5-2.7C15 21.7 14 20 14 18z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M26 8l4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <path d="M10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <circle cx="20" cy="18" r="2" fill="currentColor" opacity="0.6" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line key={deg} x1="20" y1="6" x2="20" y2="9" stroke="currentColor" strokeWidth="1" opacity="0.15"
          transform={`rotate(${deg} 20 18)`} />
      ))}
    </svg>
  );
}

export function ElectricalIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none">
      <path d="M24 4l-14 18h8l-4 14 14-18h-8l4-14z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="26" cy="8" r="2" fill="currentColor" opacity="0.3" />
      <path d="M10 34c0-3 2-5 5-5h10c3 0 5 2 5 5" stroke="currentColor" strokeWidth="2" opacity="0.3" />
    </svg>
  );
}

export function EngineIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none">
      <rect x="6" y="12" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="2.5" />
      <rect x="10" y="8" width="10" height="4" rx="2" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="20" r="5" stroke="currentColor" strokeWidth="2" opacity="0.5" />
      <circle cx="12" cy="20" r="2" fill="currentColor" opacity="0.5" />
      <path d="M24 16h8v3h-8M24 21h8v3h-8" stroke="currentColor" strokeWidth="2" opacity="0.4" />
      <circle cx="27" cy="14" r="1" fill="currentColor" opacity="0.3" />
      <circle cx="27" cy="28" r="1" fill="currentColor" opacity="0.3" />
    </svg>
  );
}

export function BatteryIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none">
      <rect x="8" y="14" width="20" height="16" rx="3" stroke="currentColor" strokeWidth="2.5" />
      <rect x="14" y="8" width="8" height="6" rx="2" fill="currentColor" opacity="0.3" stroke="currentColor" strokeWidth="2" />
      <rect x="13" y="19" width="5" height="7" rx="2" fill="currentColor" opacity="0.5" />
      <rect x="19" y="17" width="5" height="9" rx="2" fill="currentColor" opacity="0.7" />
      <line x1="8" y1="22" x2="6" y2="22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function AllProductsIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none">
      <rect x="4" y="4" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="2.5" />
      <rect x="22" y="4" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="2.5" />
      <rect x="4" y="22" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="2.5" />
      <rect x="22" y="22" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

export function getCategoryIcon(categoryId: string, className?: string) {
  const cls = className || "w-5 h-5";
  switch (categoryId) {
    case "tyres": return <TyreIcon className={cls} />;
    case "brakes": return <BrakeIcon className={cls} />;
    case "bulbs": return <BulbIcon className={cls} />;
    case "electricals": return <ElectricalIcon className={cls} />;
    case "engine": return <EngineIcon className={cls} />;
    case "battery": return <BatteryIcon className={cls} />;
    default: return <AllProductsIcon className={cls} />;
  }
}
