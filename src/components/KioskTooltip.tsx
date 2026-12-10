import React, { useId, useState } from 'react';
import { HelpCircle } from 'lucide-react';

interface KioskTooltipProps {
  text: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
  offset?: number;
}

export default function KioskTooltip({ text, position = 'top', offset }: KioskTooltipProps) {
  const [isOpen, setIsOpen] = useState(false);
  const tooltipId = useId();

  const positionClasses = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  };

  const arrowClasses = {
    top: 'top-full left-1/2 -translate-x-1/2 border-t-wood border-x-transparent border-b-transparent',
    bottom: 'bottom-full left-1/2 -translate-x-1/2 border-b-wood border-x-transparent border-t-transparent',
    left: 'left-full top-1/2 -translate-y-1/2 border-l-wood border-y-transparent border-r-transparent',
    right: 'right-full top-1/2 -translate-y-1/2 border-r-wood border-y-transparent border-l-transparent',
  };

  const offsetStyle = offset
    ? position === 'top' ? { marginBottom: `${offset}px` }
      : position === 'bottom' ? { marginTop: `${offset}px` }
      : position === 'left' ? { marginRight: `${offset}px` }
      : { marginLeft: `${offset}px` }
    : undefined;

  return (
    <div
      className="relative z-30 inline-block"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onFocus={() => setIsOpen(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setIsOpen(false);
      }}
    >
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          setIsOpen(value => !value);
        }}
        aria-label="도움말 보기"
        aria-expanded={isOpen}
        aria-describedby={isOpen ? tooltipId : undefined}
        className="rounded-full border border-uiborder bg-[#FDFCF8] p-1 text-terracotta transition-colors hover:bg-[#F3EDE2] hover:text-terracotta-hover focus-visible:outline focus-visible:outline-4 cursor-pointer"
        title="설명 보기"
      >
        <HelpCircle size={18} aria-hidden="true" />
      </button>

      {isOpen && (
        <div
          id={tooltipId}
          role="tooltip"
          style={offsetStyle}
          className={`absolute ${positionClasses[position]} z-50 w-56 rounded-xl border border-uiborder/20 bg-wood p-3 text-xs font-bold leading-relaxed text-white shadow-xl pointer-events-none`}
        >
          {text}
          <div className={`absolute border-[6px] ${arrowClasses[position]}`} />
        </div>
      )}
    </div>
  );
}
