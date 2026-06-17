type Props = { className?: string; strokeWidth?: number };

export function TriggerIcon({ className = 'w-5 h-5', strokeWidth = 1.5 }: Props) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </svg>
  );
}

export function HttpIcon({ className = 'w-5 h-5', strokeWidth = 1.5 }: Props) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
      <path d="M2 12h20M12 2c-2.8 2.67-4 5.33-4 10s1.2 7.33 4 10M12 2c2.8 2.67 4 5.33 4 10s-1.2 7.33-4 10" />
    </svg>
  );
}

export function ConditionIcon({ className = 'w-5 h-5', strokeWidth = 1.5 }: Props) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="M12 5l7 7-7 7" />
      <path d="M5 5l3 7-3 7" />
    </svg>
  );
}

export function GmailIcon({ className = 'w-5 h-5' }: Props) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <rect x="2" y="4" width="20" height="16" rx="2" fill="#fff" stroke="#e5e7eb" strokeWidth="1.2"/>
      <path d="M2 6l10 7 10-7" stroke="#ea4335" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M2 6v12" stroke="#34a853" strokeWidth="1.5"/>
      <path d="M22 6v12" stroke="#4285f4" strokeWidth="1.5"/>
    </svg>
  );
}

export function SheetsIcon({ className = 'w-5 h-5' }: Props) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="2" fill="#0f9d58" />
      <path d="M7 8h10M7 12h10M7 16h6" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M11 3v18" stroke="white" strokeWidth="1" opacity="0.4"/>
    </svg>
  );
}

export function AirtableIcon({ className = 'w-5 h-5' }: Props) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <rect x="2" y="3" width="20" height="7" rx="1.5" fill="#FCB400" />
      <rect x="2" y="12" width="9" height="9" rx="1.5" fill="#18BFFF" />
      <rect x="13" y="12" width="9" height="9" rx="1.5" fill="#F82B60" />
    </svg>
  );
}

export function LoopIcon({ className = 'w-5 h-5', strokeWidth = 1.5 }: Props) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 2l4 4-4 4" />
      <path d="M3 11V9a4 4 0 0 1 4-4h14" />
      <path d="M7 22l-4-4 4-4" />
      <path d="M21 13v2a4 4 0 0 1-4 4H3" />
    </svg>
  );
}

export function WebhookIcon({ className = 'w-5 h-5', strokeWidth = 1.5 }: Props) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 16.5A3.5 3.5 0 1 1 14.5 20" />
      <path d="M6 7.5A3.5 3.5 0 1 1 9.5 4" />
      <path d="M14.5 20H9" />
      <path d="M9.5 4l5 8.5" />
      <path d="M14.5 12.5L9 12.5" />
    </svg>
  );
}

export function NodeIconByType({
  type,
  className,
}: {
  type: 'trigger' | 'http' | 'condition' | 'gmail' | 'sheets' | 'webhook' | 'airtable' | 'loop';
  className?: string;
}) {
  switch (type) {
    case 'trigger': return <TriggerIcon className={className} />;
    case 'http': return <HttpIcon className={className} />;
    case 'condition': return <ConditionIcon className={className} />;
    case 'gmail': return <GmailIcon className={className} />;
    case 'sheets': return <SheetsIcon className={className} />;
    case 'webhook': return <WebhookIcon className={className} />;
    case 'airtable': return <AirtableIcon className={className} />;
    case 'loop': return <LoopIcon className={className} />;
  }
}

export function N8nLogo({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none">
      <rect width="40" height="40" rx="10" fill="#EA4B71"/>
      <circle cx="10" cy="20" r="5" fill="white"/>
      <circle cx="30" cy="20" r="5" fill="white"/>
      <path d="M15 20h10" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
      <circle cx="20" cy="20" r="3" fill="white"/>
    </svg>
  );
}

export function ArrowIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6"/>
    </svg>
  );
}
