"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { IconCheck, IconChevronDown } from "@tabler/icons-react";

export type DropdownOption<T extends string> = {
  value: T;
  label: string;
  /** Shown on the button when selected; defaults to `label`. */
  buttonLabel?: string;
  count?: number;
  /** Draw a divider below this option. */
  divider?: boolean;
};

type DropdownProps<T extends string> = {
  icon: ReactNode;
  options: DropdownOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Bordered pill (filters) or borderless ghost (sort). */
  appearance: "outline" | "ghost";
  align?: "left" | "right";
  menuWidth: number;
  compact?: boolean;
  showChevron?: boolean;
  ariaLabel?: string;
};

export function Dropdown<T extends string>({
  icon,
  options,
  value,
  onChange,
  appearance,
  align = "left",
  menuWidth,
  compact = false,
  showChevron = true,
  ariaLabel,
}: DropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const selected = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const base = compact
    ? "h-9 whitespace-nowrap rounded-full border text-[13px] flex items-center"
    : "h-9 rounded-full border text-[14px] flex items-center transition-colors";
  const look =
    appearance === "outline"
      ? `${compact ? "pl-3 pr-2 gap-1.5" : "pl-3 pr-2.5 gap-2 hover:border-ink"} border-ink/30`
      : `${compact ? "pl-2.5 pr-2 gap-1" : "pl-3 pr-2.5 gap-1.5 hover:bg-mist/35"} border-transparent`;

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={ariaLabel}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((o) => !o);
        }}
        className={`${base} ${look} ${open ? "border-ink! bg-white" : ""}`}
      >
        {icon}
        <span>{selected.buttonLabel ?? selected.label}</span>
        {showChevron && (
          <IconChevronDown
            size={compact ? 15 : 16}
            className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        )}
      </button>
      {open && (
        <div
          id={menuId}
          role="listbox"
          style={{ width: menuWidth }}
          className={`absolute top-11 z-20 rounded-[8px] border border-ink/10 bg-white py-1.5 shadow-[0_8px_24px_rgba(51,51,51,0.12)] ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {options.map((option) => {
            const checked = option.value === value;
            return (
              <div key={option.value}>
                <button
                  type="button"
                  role="option"
                  aria-selected={checked}
                  onClick={(e) => {
                    e.stopPropagation();
                    onChange(option.value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center gap-2.5 px-3 text-left text-[14px] ${
                    compact ? "h-11" : "h-9 hover:bg-paper"
                  } ${checked ? "font-medium" : ""}`}
                >
                  <IconCheck size={16} className={`text-amber-mid ${checked ? "" : "invisible"}`} />
                  {option.label}
                  {option.count !== undefined && (
                    <span className="ml-auto text-[12px] text-ink/60 tabular-nums">
                      {option.count}
                    </span>
                  )}
                </button>
                {option.divider && <div className="my-1 border-t border-ink/10" />}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
