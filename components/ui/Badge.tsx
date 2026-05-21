type Color = 'green' | 'orange' | 'blue';

interface BadgeProps {
  children: React.ReactNode;
  color?: Color;
}

const colorMap: Record<Color, string> = {
  green: 'bg-brand-green/10 text-brand-green',
  orange: 'bg-brand-orange/10 text-brand-orange',
  blue: 'bg-brand-blue/10 text-brand-blue',
};

export default function Badge({ children, color = 'green' }: BadgeProps) {
  return (
    <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${colorMap[color]}`}>
      {children}
    </span>
  );
}
