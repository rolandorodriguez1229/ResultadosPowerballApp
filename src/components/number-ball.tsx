import { cn } from '@/lib/utils';

interface NumberBallProps {
  number: number | string;
  type: 'regular' | 'Powerball' | 'Mega Millions' | 'multiplier';
  label?: string;
  labelSide?: boolean;
}

export function NumberBall({ number, type, label, labelSide = false }: NumberBallProps) {
  const baseClasses = 'flex flex-col items-center justify-center rounded-full font-bold text-white shadow-lg';
  const sizeClasses = 'w-12 h-12 md:w-16 md:h-16';
  const textClasses = 'text-xl md:text-3xl';

  const typeStyles = {
    regular: 'bg-white text-primary border-2 border-gray-200',
    'Powerball': 'bg-red-500',
    'Mega Millions': 'bg-yellow-500 text-primary',
    multiplier: 'bg-blue-600',
  };

  if (labelSide) {
    return (
      <div className="flex items-center gap-2">
         <div className={cn(baseClasses, sizeClasses, typeStyles[type])}>
            <span className={textClasses}>{number}</span>
        </div>
        {label && <span className="text-sm font-semibold text-muted-foreground">{label}</span>}
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-1">
      <div className={cn(baseClasses, sizeClasses, typeStyles[type])}>
        <span className={textClasses}>{number}</span>
      </div>
      {label && <span className="text-xs font-semibold text-muted-foreground mt-1">{label}</span>}
    </div>
  );
}
