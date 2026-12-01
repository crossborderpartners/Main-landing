import { ICONS, WHATSAPP_PATH, type IconName } from '../../data/icons';

interface Props {
  name: IconName | 'whatsapp';
  className?: string;
  strokeWidth?: number;
}

export default function Icon({ name, className = 'w-5 h-5', strokeWidth = 1.7 }: Props) {
  if (name === 'whatsapp') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={WHATSAPP_PATH} />
      </svg>
    );
  }
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={ICONS[name]} />
    </svg>
  );
}
