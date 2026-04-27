'use client';

interface ProgressBarProps {
  value: number; // 0-100
  label?: string;
  showPercent?: boolean;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
}

export default function ProgressBar({ value, label, showPercent = true, size = 'md', color }: ProgressBarProps) {
  const height = size === 'sm' ? 'h-1.5' : size === 'lg' ? 'h-3' : 'h-2';
  const fill = color || '#F5A623';

  return (
    <div className="w-full">
      {(label || showPercent) && (
        <div className="flex justify-between items-center mb-1.5">
          {label && <span className="text-xs text-[#8A9BB8]">{label}</span>}
          {showPercent && <span className="text-xs font-medium text-[#F5A623]">{value}%</span>}
        </div>
      )}
      <div className={`w-full ${height} bg-[#243050] rounded-full overflow-hidden`}>
        <div
          className={`${height} rounded-full transition-all duration-500`}
          style={{ width: `${Math.min(100, Math.max(0, value))}%`, backgroundColor: fill }}
        />
      </div>
    </div>
  );
}
