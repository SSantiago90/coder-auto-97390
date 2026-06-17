type IconProps = { className?: string; strokeWidth?: number };

const base = (className?: string) =>
  `w-7 h-7 ${className ?? ''}`;

export function CrmIcon({ className, strokeWidth = 1.5 }: IconProps) {
  return (
    <svg className={base(className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="3.5" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <circle cx="17" cy="6" r="2.5" />
      <path d="M14.5 13.5c1.5-1 3.5-1 5 0" />
    </svg>
  );
}

export function ProjectsIcon({ className, strokeWidth = 1.5 }: IconProps) {
  return (
    <svg className={base(className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M8 9h8M8 13h5" />
      <path d="M3 8h18" />
      <path d="M7 4v4M11 4v4" />
    </svg>
  );
}

export function ContentIcon({ className, strokeWidth = 1.5 }: IconProps) {
  return (
    <svg className={base(className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 9h18" />
      <path d="M8 3v4M16 3v4" />
      <circle cx="8" cy="14" r="1" fill="currentColor" />
      <circle cx="12" cy="14" r="1" fill="currentColor" />
      <circle cx="16" cy="14" r="1" fill="currentColor" />
      <path d="M7 17h10" />
    </svg>
  );
}

export function FinanceIcon({ className, strokeWidth = 1.5 }: IconProps) {
  return (
    <svg className={base(className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 17l4-4 4 3 4-7 6 6" />
      <path d="M21 17H3" />
      <path d="M3 21h18" />
    </svg>
  );
}

export function CaseIcon({ name, className, strokeWidth }: IconProps & { name: 'crm' | 'projects' | 'content' | 'finance' }) {
  switch (name) {
    case 'crm':
      return <CrmIcon className={className} strokeWidth={strokeWidth} />;
    case 'projects':
      return <ProjectsIcon className={className} strokeWidth={strokeWidth} />;
    case 'content':
      return <ContentIcon className={className} strokeWidth={strokeWidth} />;
    case 'finance':
      return <FinanceIcon className={className} strokeWidth={strokeWidth} />;
  }
}

export function ChevronIcon({ className, strokeWidth = 1.5 }: IconProps) {
  return (
    <svg className={className ?? 'w-4 h-4'} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function CloseIcon({ className, strokeWidth = 1.5 }: IconProps) {
  return (
    <svg className={className ?? 'w-5 h-5'} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 6l12 12M6 18L18 6" />
    </svg>
  );
}

export function ArrowRightIcon({ className, strokeWidth = 1.5 }: IconProps) {
  return (
    <svg className={className ?? 'w-4 h-4'} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function SparklesIcon({ className, strokeWidth = 1.5 }: IconProps) {
  return (
    <svg className={className ?? 'w-4 h-4'} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z" />
      <path d="M19 14l.9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14z" />
    </svg>
  );
}

export function TableIcon({ className, strokeWidth = 1.5 }: IconProps) {
  return (
    <svg className={className ?? 'w-4 h-4'} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 10h18M9 4v16" />
    </svg>
  );
}

export function LayoutIcon({ className, strokeWidth = 1.5 }: IconProps) {
  return (
    <svg className={className ?? 'w-4 h-4'} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M9 9v11" />
    </svg>
  );
}

export function BoltIcon({ className, strokeWidth = 1.5 }: IconProps) {
  return (
    <svg className={className ?? 'w-4 h-4'} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
    </svg>
  );
}

export function AirtableMark({ className }: { className?: string }) {
  return (
    <svg className={className ?? 'w-6 h-6'} viewBox="0 0 32 32" fill="none">
      <path d="M19.3 3.4L5.4 9.1c-.6.2-.6 1.1 0 1.4l6.1 2.5c.4.2.8 0 .9-.4l7.7-8.7c.4-.4-.2-1-.8-.5z" fill="#FF8200"/>
      <path d="M19.3 3.4l7.4 5.4c.4.3.4.9 0 1.2l-6.9 6.1c-.3.3-.8.2-1-.2L12.5 13c-.2-.4 0-.8.3-1l6.5-8.6z" fill="#FFB800"/>
      <path d="M26.6 9.9l-7.2 5.9c-.3.3-.4.7-.2 1.1l2.5 4.4c.2.4.7.4 1 .1l4-3.5c.1-.1.2-.3.2-.4V10.3c0-.5-.3-.7-.3-.4z" fill="#E83E8C"/>
      <path d="M12.7 13.4l6.6 3.2c.3.2.5.5.5.8v6.8c0 .6-.7.9-1.1.5L12 17.5c-.2-.2-.3-.4-.3-.7v-2.6c0-.5.5-.9 1-.8z" fill="#8B3DFF"/>
      <path d="M12.4 13.1L5.3 16c-.4.2-.4.8 0 1l6.5 3.2c.3.1.6 0 .8-.3l.3-6.4c0-.4-.2-.6-.5-.4z" fill="#18BFFF"/>
    </svg>
  );
}
