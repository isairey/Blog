
import {
  cloneElement,
  isValidElement,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from 'react';

import './Dropdown.css';

export type DropdownPosition =
  | 'bottom-left'
  | 'bottom-right'
  | 'top-left'
  | 'top-right';

export interface DropdownItem {
  id: string;
  label: string;
  icon?: ReactNode;
  description?: string;
  disabled?: boolean;
  danger?: boolean;
  divider?: boolean;
  onClick?: () => void;
}

export interface DropdownGroup {
  id: string;
  label?: string;
  items: DropdownItem[];
}

export interface DropdownProps {
  children: ReactNode;
  items?: DropdownItem[];
  groups?: DropdownGroup[];
  position?: DropdownPosition;
  triggerLabel?: string;
  className?: string;
  menuClassName?: string;
  disabled?: boolean;
  closeOnSelect?: boolean;
  closeOnOutsideClick?: boolean;
  closeOnEscape?: boolean;
  fullWidth?: boolean;
  header?: ReactNode;
  footer?: ReactNode;
  emptyMessage?: string;
  onOpenChange?: (isOpen: boolean) => void;
}

function Dropdown({
  children,
  items = [],
  groups = [],
  position = 'bottom-right',
  triggerLabel = 'Abrir menú',
  className = '',
  menuClassName = '',
  disabled = false,
  closeOnSelect = true,
  closeOnOutsideClick = true,
  closeOnEscape = true,
  fullWidth = false,
  header,
  footer,
  emptyMessage = 'No hay opciones disponibles.',
  onOpenChange,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  const generatedId = useId();
  const menuId = `dropdown-${generatedId}`;

  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const allItems = groups.length > 0
    ? groups.flatMap((group) => group.items)
    : items;

  const hasItems = allItems.length > 0;

  const updateOpenState = (nextState: boolean) => {
    setIsOpen(nextState);
    onOpenChange?.(nextState);
  };

  const toggleDropdown = () => {
    if (disabled) return;

    updateOpenState(!isOpen);
  };

  const closeDropdown = (restoreFocus = false) => {
    updateOpenState(false);

    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  };

  useEffect(() => {
    if (!isOpen || !closeOnOutsideClick) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        closeDropdown();
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isOpen, closeOnOutsideClick]);

  useEffect(() => {
    if (!isOpen || !closeOnEscape) return;

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeDropdown(true);
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeOnEscape]);

  useEffect(() => {
    if (!isOpen) return;

    const firstItem = menuRef.current?.querySelector<HTMLElement>(
      '[role="menuitem"]:not([aria-disabled="true"])',
    );

    firstItem?.focus();
  }, [isOpen]);

  const handleItemClick = (item: DropdownItem) => {
    if (item.disabled) return;

    item.onClick?.();

    if (closeOnSelect) {
      closeDropdown();
    }
  };

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const menuItems = Array.from(
      menuRef.current?.querySelectorAll<HTMLElement>(
        '[role="menuitem"]:not([aria-disabled="true"])',
      ) ?? [],
    );

    const currentIndex = menuItems.indexOf(
      document.activeElement as HTMLElement,
    );

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      menuItems[(currentIndex + 1) % menuItems.length]?.focus();
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();

      const previousIndex =
        currentIndex <= 0
          ? menuItems.length - 1
          : currentIndex - 1;

      menuItems[previousIndex]?.focus();
    }

    if (event.key === 'Home') {
      event.preventDefault();
      menuItems[0]?.focus();
    }

    if (event.key === 'End') {
      event.preventDefault();
      menuItems[menuItems.length - 1]?.focus();
    }
  };

  const renderItem = (item: DropdownItem) => (
    <div key={item.id}>
      {item.divider && (
        <div
          className="dropdown__divider"
          role="separator"
        />
      )}

      <button
        type="button"
        role="menuitem"
        className={[
          'dropdown__item',
          item.danger && 'dropdown__item--danger',
          item.disabled && 'dropdown__item--disabled',
        ]
          .filter(Boolean)
          .join(' ')}
        disabled={item.disabled}
        aria-disabled={item.disabled || undefined}
        onClick={() => handleItemClick(item)}
        tabIndex={-1}
      >
        {item.icon && (
          <span className="dropdown__item-icon">
            {item.icon}
          </span>
        )}

        <span className="dropdown__item-content">
          <span className="dropdown__item-label">
            {item.label}
          </span>

          {item.description && (
            <span className="dropdown__item-description">
              {item.description}
            </span>
          )}
        </span>
      </button>
    </div>
  );

  const trigger = isValidElement(children)
    ? cloneElement(
        children as ReactElement<Record<string, unknown>>,
        {
          ref: triggerRef,
          'aria-haspopup': 'menu',
          'aria-expanded': isOpen,
          'aria-controls': menuId,
          'aria-label':
            (children.props as { 'aria-label'?: string })['aria-label']
            ?? triggerLabel,
          onClick: () => toggleDropdown(),
        },
      )
    : (
      <button
        ref={(element) => {
          triggerRef.current = element;
        }}
        type="button"
        className="dropdown__default-trigger"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-label={triggerLabel}
        onClick={toggleDropdown}
      >
        {children}
      </button>
    );

  return (
    <div
      ref={dropdownRef}
      className={[
        'dropdown',
        `dropdown--${position}`,
        isOpen && 'dropdown--open',
        fullWidth && 'dropdown--full-width',
        disabled && 'dropdown--disabled',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {trigger}

      {isOpen && (
        <div
          ref={menuRef}
          id={menuId}
          className={[
            'dropdown__menu',
            menuClassName,
          ]
            .filter(Boolean)
            .join(' ')}
          role="menu"
          aria-label={triggerLabel}
          onKeyDown={handleMenuKeyDown}
        >
          {header && (
            <div className="dropdown__header">
              {header}
            </div>
          )}

          {groups.length > 0
            ? groups.map((group) => (
                <div
                  key={group.id}
                  className="dropdown__group"
                >
                  {group.label && (
                    <div className="dropdown__group-label">
                      {group.label}
                    </div>
                  )}

                  {group.items.map(renderItem)}
                </div>
              ))
            : hasItems
              ? items.map(renderItem)
              : (
                <div className="dropdown__empty">
                  {emptyMessage}
                </div>
              )}

          {footer && (
            <div className="dropdown__footer">
              {footer}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Dropdown;
