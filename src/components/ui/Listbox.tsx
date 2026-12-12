'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { cx } from '@/lib/utils';

export interface ListboxOption {
  value: string;
  label: string;
}

interface ListboxProps {
  name: string;
  label: string;
  options: readonly ListboxOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  error?: string;
  disabled?: boolean;
}

/** Accessible custom dropdown. A hidden input carries the value so FormData picks it up. */
export function Listbox({ name, label, options, value, onChange, placeholder, error, disabled }: ListboxProps) {
  const baseId = useId();
  const listId = `${baseId}-list`;
  const errorId = `${baseId}-error`;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const selected = options.find((option) => option.value === value);

  // Close when clicking outside.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [open]);

  const openList = () => {
    setActive(Math.max(0, options.findIndex((option) => option.value === value)));
    setOpen(true);
  };

  const choose = (index: number) => {
    const option = options[index];
    if (option) onChange(option.value);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (!open) openList();
        else setActive((index) => Math.min(options.length - 1, index + 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (!open) openList();
        else setActive((index) => Math.max(0, index - 1));
        break;
      case 'Enter':
      case ' ':
        if (open) {
          event.preventDefault();
          choose(active);
        }
        break;
      case 'Escape':
        setOpen(false);
        break;
      default:
    }
  };

  return (
    <div className="field" ref={rootRef}>
      <span className="field__label" id={`${baseId}-label`}>
        {label} *
      </span>
      <input type="hidden" name={name} value={value} />
      <div className="listbox">
        <button
          ref={buttonRef}
          type="button"
          className={cx('listbox__button', !selected && 'is-placeholder')}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-labelledby={`${baseId}-label`}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          disabled={disabled}
          onClick={() => (open ? setOpen(false) : openList())}
          onKeyDown={onKeyDown}
        >
          <span>{selected?.label ?? placeholder}</span>
          <span aria-hidden="true">⌄</span>
        </button>
        {open && (
          <ul id={listId} role="listbox" aria-labelledby={`${baseId}-label`} className="listbox__list">
            {options.map((option, index) => (
              <li
                key={option.value}
                role="option"
                aria-selected={option.value === value}
                className={cx('listbox__option', index === active && 'is-active', option.value === value && 'is-selected')}
                onMouseEnter={() => setActive(index)}
                onClick={() => choose(index)}
              >
                {option.label}
              </li>
            ))}
          </ul>
        )}
      </div>
      {error && (
        <p id={errorId} className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
