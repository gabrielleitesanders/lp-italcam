import { LucideIcon } from 'lucide-react';

interface BenefitItemProps {
  icon: LucideIcon;
  title: string;
  description: string;
  accentColor?: 'blue' | 'green';
}

export function BenefitItem({
  icon: Icon,
  title,
  description,
  accentColor = 'blue',
}: BenefitItemProps) {
  const accent =
    accentColor === 'green'
      ? 'bg-italcam-green/10 text-italcam-green'
      : 'bg-italcam-blue/10 text-italcam-blue';

  return (
    <li className="flex gap-4">
      <div
        className={`shrink-0 w-11 h-11 rounded-xl flex items-center justify-center ${accent}`}
      >
        <Icon className="w-5 h-5" strokeWidth={2.2} />
      </div>
      <div className="pt-1">
        <h4 className="font-semibold text-italcam-ink leading-snug">{title}</h4>
        <p className="mt-1 text-italcam-ink/70 leading-relaxed text-[15px]">
          {description}
        </p>
      </div>
    </li>
  );
}
