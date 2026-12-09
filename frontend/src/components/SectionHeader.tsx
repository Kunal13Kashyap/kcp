import { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  dark?: boolean;
  align?: 'left' | 'center';
}

export default function SectionHeader({ eyebrow, title, description, dark, align = 'left' }: SectionHeaderProps) {
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <p data-reveal className={`eyebrow mb-5 flex items-center gap-3 ${dark ? 'text-accent' : 'text-accent-600'} ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="inline-block h-px w-10 bg-current" />
        {eyebrow}
      </p>
      <h2 data-reveal className={`font-display text-display-lg ${dark ? 'text-paper' : 'text-ink'}`}>
        {title}
      </h2>
      {description && (
        <p data-reveal className={`mt-6 text-lg leading-relaxed ${dark ? 'text-paper/60' : 'text-ink/60'}`}>
          {description}
        </p>
      )}
    </div>
  );
}
