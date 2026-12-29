import { motion } from 'framer-motion';

interface EditorialStampProps {
  title: string;
  subtitle?: string;
  rotate?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  animateSlam?: boolean;
}

export function EditorialStamp({
  title,
  subtitle,
  rotate = -11,
  size = 'md',
  className = '',
  animateSlam = true,
}: EditorialStampProps) {
  const paddingClass =
    size === 'sm'
      ? 'px-2 py-1'
      : size === 'lg'
        ? 'px-4 py-2'
        : 'px-3 py-1.5';

  const titleClass =
    size === 'sm'
      ? 'text-[11px]'
      : size === 'lg'
        ? 'text-[16px]'
        : 'text-[13px]';

  return (
    <motion.div
      initial={
        animateSlam
          ? { scale: 2.2, opacity: 0, rotate: rotate - 8 }
          : { scale: 1, opacity: 0.92, rotate }
      }
      animate={{ scale: 1, opacity: 0.92, rotate }}
      transition={{
        type: 'spring',
        stiffness: 380,
        damping: 22,
      }}
      className={`pointer-events-none inline-block select-none rounded-[2px] border-[1.5px] border-[#CC3A28] bg-[#CC3A28]/[0.06] p-[2px] text-[#CC3A28] ${className}`}
      style={{
        boxShadow: '0 0 0 0.5px rgba(204, 58, 40, 0.25)',
      }}
    >
      <div
        className={`flex flex-col items-center justify-center rounded-[1px] border border-[#CC3A28]/70 text-center ${paddingClass}`}
      >
        <span
          className={`editorial-title whitespace-nowrap font-bold leading-tight text-[#CC3A28] ${titleClass}`}
        >
          {title}
        </span>
        {subtitle && (
          <span className="editorial-mono mt-0.5 whitespace-nowrap text-[8.5px] leading-none text-[#CC3A28]/90">
            {subtitle}
          </span>
        )}
      </div>
    </motion.div>
  );
}
