import { motion } from 'framer-motion';

interface EditorialStampProps {
  title: string;
  subtitle?: string;
  rotate?: number;
  size?: 'sm' | 'md' | 'lg';
  accentColor?: string;
  className?: string;
  animateSlam?: boolean;
}

export function EditorialStamp({
  title,
  subtitle,
  rotate = -11,
  size = 'md',
  accentColor = '#C83E2B',
  className = '',
  animateSlam = true,
}: EditorialStampProps) {
  const paddingClass =
    size === 'sm' ? 'px-2 py-1' : size === 'lg' ? 'px-4 py-2' : 'px-3 py-1.5';

  const titleClass =
    size === 'sm' ? 'text-[11px]' : size === 'lg' ? 'text-[15.5px]' : 'text-[13px]';

  return (
    <motion.div
      initial={
        animateSlam
          ? { scale: 2.2, opacity: 0, rotate: rotate - 8 }
          : { scale: 1, opacity: 0.94, rotate }
      }
      animate={{ scale: 1, opacity: 0.94, rotate }}
      transition={{
        type: 'spring',
        stiffness: 380,
        damping: 22,
      }}
      style={{
        borderColor: accentColor,
        color: accentColor,
        boxShadow: '0 4px 14px rgba(28, 27, 25, 0.12)',
      }}
      className={`pointer-events-none inline-block select-none rounded-[2px] border-[1.5px] bg-[#FCFBF8]/94 p-[2px] ${className}`}
    >
      <div
        style={{ borderColor: accentColor }}
        className={`flex flex-col items-center justify-center rounded-[1px] border text-center ${paddingClass}`}
      >
        <span
          className={`editorial-title whitespace-nowrap font-bold leading-tight ${titleClass}`}
        >
          {title}
        </span>
        {subtitle && (
          <span className="editorial-mono mt-0.5 whitespace-nowrap text-[8px] leading-none opacity-90">
            {subtitle}
          </span>
        )}
      </div>
    </motion.div>
  );
}
