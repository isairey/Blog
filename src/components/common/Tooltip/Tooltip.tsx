
import {
  cloneElement,
  isValidElement,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from 'react';

import './Tooltip.css';

export type TooltipPosition = 'top' | 'right' | 'bottom' | 'left';

export interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  position?: TooltipPosition;
  delay?: number;
  disabled?: boolean;
  className?: string;
  tooltipClassName?: string;
  showArrow?: boolean;
  maxWidth?: number | string;
  id?: string;
}

function Tooltip({
  content,
  children,
  position = 'top',
  delay = 200,
  disabled = false,
  className = '',
  tooltipClassName = '',
  showArrow = true,
  maxWidth = 240,
  id,
}: TooltipProps) {
  const generatedId = useId();
  const tooltipId = id ?? `tooltip-${generatedId}`;

  const [isVisible, setIsVisible] = useState(false);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapperRef = useRef<HTMLSpanElement>(null);

  const clearTooltipTimeout = () => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const showTooltip = () => {
    if (disabled || !content) return;

    clearTooltipTimeout();

    if (delay <= 0) {
      setIsVisible(true);
      return;
    }

    timeoutRef.current = setTimeout(() => {
      setIsVisible(true);
      timeoutRef.current = null;
    }, delay);
  };

  const hideTooltip = () => {
    clearTooltipTimeout();
    setIsVisible(false);
  };

  useEffect(() => {
    return () => {
      clearTooltipTimeout();
    };
  }, []);

  useEffect(() => {
    if (disabled) {
      hideTooltip();
    }
  }, [disabled]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        hideTooltip();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const tooltipStyle: CSSProperties = {
    maxWidth:
      typeof maxWidth === 'number' ? `${maxWidth}px` : maxWidth,
  };

  const wrapperClassNames = [
    'tooltip',
    `tooltip--${position}`,
    isVisible && 'tooltip--visible',
    disabled && 'tooltip--disabled',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const tooltipClassNames = [
    'tooltip__content',
    tooltipClassName,
  ]
    .filter(Boolean)
    .join(' ');

  const child = isValidElement(children)
    ? cloneElement(
        children as ReactElement<HTMLAttributes<HTMLElement>>,
        {
          'aria-describedby': isVisible
            ? tooltipId
            : undefined,
        },
      )
    : children;

  return (
    <span
      ref={wrapperRef}
      className={wrapperClassNames}
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
      onFocus={showTooltip}
      onBlur={hideTooltip}
    >
      {child}

      {!disabled && content && (
        <span
          id={tooltipId}
          role="tooltip"
          className={tooltipClassNames}
          style={tooltipStyle}
          aria-hidden={!isVisible}
        >
          {showArrow && (
            <span
              className="tooltip__arrow"
              aria-hidden="true"
            />
          )}

          <span className="tooltip__text">
            {content}
          </span>
        </span>
      )}
    </span>
  );
}

export default Tooltip;
