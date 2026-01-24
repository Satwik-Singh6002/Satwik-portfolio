
import { useTypingAnimation } from '../hooks/useScrollAnimation';

interface TypingTextProps {
  texts: string[];
  className?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  cursorClassName?: string;
}

export default function TypingText({
  texts,
  className = '',
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseDuration = 2000,
  cursorClassName = ''
}: TypingTextProps) {
  const displayText = useTypingAnimation(texts, typingSpeed, deletingSpeed, pauseDuration);

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span>{displayText}</span>
      <span
        className={`inline-block w-0.5 h-[1.1em] ml-1 bg-current animate-blink ${cursorClassName}`}
        aria-hidden="true"
      />

      <style>{`
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 1s step-end infinite;
        }
      `}</style>
    </span>
  );
}
