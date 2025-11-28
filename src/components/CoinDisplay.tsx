import { motion } from 'motion/react';
import { Coins } from 'lucide-react';

interface CoinDisplayProps {
  amount: number;
  size?: 'sm' | 'md' | 'lg';
  animate?: boolean;
}

export default function CoinDisplay({ amount, size = 'md', animate = false }: CoinDisplayProps) {
  const sizes = {
    sm: 'text-sm gap-1',
    md: 'text-base gap-2',
    lg: 'text-xl gap-2'
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  const Component = animate ? motion.div : 'div';

  return (
    <Component
      className={`coin-display inline-flex items-center ${sizes[size]} bg-gradient-to-r from-yellow-400 to-yellow-500 text-navy px-3 py-1.5 rounded-full font-semibold shadow-md`}
      {...(animate && {
        initial: { scale: 0.8 },
        animate: { scale: [0.8, 1.2, 1] },
        transition: { duration: 0.3 }
      })}
    >
      <Coins className={iconSizes[size]} />
      <span>{amount.toLocaleString('pt-BR')}</span>
    </Component>
  );
}