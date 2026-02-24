import React from 'react';
import { cn } from '@/lib/utils';

interface SpinnerProps extends React.ComponentProps<'div'> {
    size?: number; // e.g. 16, 24, 32
    invert?: boolean;
    disabled?: boolean;
}

export function Spinner({ size = 16, invert, disabled, className, ...props }: SpinnerProps) {
    if (disabled) return null;

    const sizePx = `${size}px`;
    const barWidth = `${(size * 0.2).toFixed(2)}px`;
    const barHeight = `${(size * 0.075).toFixed(2)}px`;
    return (
        <div className={cn('relative', className)} style={{ width: sizePx, height: sizePx }} {...props}>
            {[...Array(8)].map((_, i) => (
                <div
                    key={i}
                    className="absolute inset-0 flex animate-spin justify-center"
                    style={{
                        animationDelay: `${i * -125}ms`,
                        transform: `rotate(${i * 45}deg)`,
                        opacity: 1 - (i * 0.1),
                    }}
                >
                    <div
                        className="bg-gradient-to-b from-sky-400 to-purple-500"
                        style={{
                            width: barWidth,
                            height: barHeight,
                            borderRadius: '9999px',
                            boxShadow: '0 0 10px rgba(14, 165, 233, 0.5)',
                        }}
                    />
                </div>
            ))}
        </div>
    );
}
