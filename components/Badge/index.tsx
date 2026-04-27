'use client';

interface BadgeProps {
  icon: string;
  label: string;
  earned?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function Badge({ icon, label, earned = false, size = 'md' }: BadgeProps) {
  const dim = size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-20 h-20' : 'w-14 h-14';
  const iconSize = size === 'sm' ? 'text-xl' : size === 'lg' ? 'text-4xl' : 'text-2xl';
  const labelSize = size === 'sm' ? 'text-[10px]' : size === 'lg' ? 'text-sm' : 'text-xs';

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        className={`${dim} rounded-full flex items-center justify-center border-2 transition-all duration-200 ${
          earned
            ? 'border-[#F5A623] bg-[#1A2540] shadow-[0_0_12px_rgba(245,166,35,0.3)]'
            : 'border-[#243050] bg-[#141E35] opacity-40 grayscale'
        }`}
      >
        <span className={iconSize}>{icon}</span>
      </div>
      {label && (
        <span className={`${labelSize} text-center font-medium ${earned ? 'text-[#F5A623]' : 'text-[#4A5A78]'}`}>
          {label}
        </span>
      )}
    </div>
  );
}
