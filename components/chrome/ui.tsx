"use client";

import { useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";

/* Small Figma-flavoured primitives shared by the panels. */

export function IconButton({
  icon: Icon,
  label,
  onClick,
  active = false,
  inert = false,
  size = 24,
  iconSize = 14,
  className = "",
  tone = "muted",
}: {
  icon: LucideIcon;
  label: string;
  onClick?: () => void;
  active?: boolean;
  inert?: boolean;
  size?: number;
  iconSize?: number;
  className?: string;
  tone?: "muted" | "dim";
}) {
  const base = inert
    ? "cursor-default text-chrome-dim/80"
    : active
      ? "bg-accent-bg text-accent"
      : tone === "dim"
        ? "text-chrome-dim hover:bg-surface hover:text-chrome-text"
        : "text-chrome-muted hover:bg-surface hover:text-chrome-text";
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={inert ? undefined : onClick}
      tabIndex={inert ? -1 : 0}
      className={`flex shrink-0 items-center justify-center rounded-md transition-colors ${base} ${className}`}
      style={{ width: size, height: size }}
    >
      <Icon size={iconSize} strokeWidth={1.75} />
    </button>
  );
}

export function SectionHeader({
  title,
  right,
  className = "",
}: {
  title: string;
  right?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex h-8 items-center justify-between ${className}`}>
      <span className="text-[11px] font-semibold text-chrome-text">{title}</span>
      {right && <div className="flex items-center gap-0.5">{right}</div>}
    </div>
  );
}

export function SubLabel({ children }: { children: React.ReactNode }) {
  return <div className="mb-1.5 text-[11px] text-chrome-muted">{children}</div>;
}

interface NumberFieldProps {
  label: string;
  value: number;
  onCommit?: (v: number) => void;
  suffix?: string;
  min?: number;
  max?: number;
  step?: number;
  readOnly?: boolean;
  className?: string;
  decimals?: number;
}

/** Figma-style numeric field: type + Enter, ↑/↓ (Shift = ×10), blur to commit. */
export function NumberField({
  label,
  value,
  onCommit,
  suffix = "",
  min = -Infinity,
  max = Infinity,
  step = 1,
  readOnly = false,
  className = "",
  decimals = 0,
}: NumberFieldProps) {
  const [text, setText] = useState(value.toFixed(decimals));
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!focused) setText(value.toFixed(decimals));
  }, [value, focused, decimals]);

  const commit = (raw: string) => {
    const n = parseFloat(raw.replace(/[^\d.-]/g, ""));
    if (!Number.isNaN(n) && onCommit) onCommit(Math.min(max, Math.max(min, n)));
    else setText(value.toFixed(decimals));
  };

  const editable = !readOnly && !!onCommit;

  return (
    <label
      className={`flex h-7 items-center gap-1.5 rounded-md border px-2 ${
        editable
          ? "border-transparent bg-surface focus-within:border-accent focus-within:bg-panel"
          : "border-transparent bg-surface/70"
      } ${className}`}
    >
      <span className="w-3 shrink-0 select-none text-[11px] text-chrome-dim">{label}</span>
      <input
        type="text"
        inputMode="decimal"
        value={text}
        readOnly={!editable}
        onFocus={(e) => {
          setFocused(true);
          e.target.select();
        }}
        onBlur={(e) => {
          setFocused(false);
          if (editable) commit(e.target.value);
        }}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (!editable) return;
          if (e.key === "Enter") {
            commit(text);
            (e.target as HTMLInputElement).blur();
          } else if (e.key === "Escape") {
            setText(value.toFixed(decimals));
            (e.target as HTMLInputElement).blur();
          } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
            e.preventDefault();
            const delta = (e.key === "ArrowUp" ? 1 : -1) * step * (e.shiftKey ? 10 : 1);
            const n = (parseFloat(text) || 0) + delta;
            const clamped = Math.min(max, Math.max(min, n));
            setText(clamped.toFixed(decimals));
            onCommit?.(clamped);
          }
          e.stopPropagation();
        }}
        className={`w-full min-w-0 bg-transparent font-mono text-[11px] outline-none ${
          editable ? "text-chrome-text" : "cursor-default text-chrome-muted"
        }`}
      />
      {suffix && <span className="shrink-0 text-[11px] text-chrome-dim">{suffix}</span>}
    </label>
  );
}

export function ColorField({
  value,
  onChange,
  opacity,
  onOpacityChange,
  onRemove,
  onToggleVisible,
  visible = true,
  readOnly = false,
}: {
  value: string;
  onChange?: (hex: string) => void;
  opacity?: number;
  onOpacityChange?: (v: number) => void;
  onRemove?: () => void;
  onToggleVisible?: () => void;
  visible?: boolean;
  readOnly?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [hex, setHex] = useState(value.replace("#", "").toUpperCase());
  useEffect(() => setHex(value.replace("#", "").toUpperCase()), [value]);

  const commitHex = (raw: string) => {
    const clean = raw.replace(/[^0-9a-fA-F]/g, "").slice(0, 6);
    if (clean.length === 6 && onChange) onChange(`#${clean.toUpperCase()}`);
    else setHex(value.replace("#", "").toUpperCase());
  };

  return (
    <div className="flex h-7 items-center gap-1.5 rounded-md bg-surface px-1.5">
      <button
        type="button"
        aria-label="Pick color"
        onClick={() => !readOnly && inputRef.current?.click()}
        className={`relative h-4 w-4 shrink-0 rounded-[3px] ring-1 ring-black/10 ${readOnly ? "cursor-default" : ""}`}
        style={{ background: value }}
      >
        <input
          ref={inputRef}
          type="color"
          value={value.length === 7 ? value : "#000000"}
          onChange={(e) => onChange?.(e.target.value.toUpperCase())}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          tabIndex={-1}
          disabled={readOnly}
        />
      </button>
      <input
        type="text"
        value={hex}
        readOnly={readOnly || !onChange}
        onChange={(e) => setHex(e.target.value)}
        onBlur={(e) => !readOnly && commitHex(e.target.value)}
        onKeyDown={(e) => {
          e.stopPropagation();
          if (e.key === "Enter") (e.target as HTMLInputElement).blur();
        }}
        className={`w-[58px] bg-transparent font-mono text-[11px] uppercase outline-none ${
          readOnly ? "cursor-default text-chrome-muted" : "text-chrome-text"
        }`}
      />
      {opacity !== undefined && (
        <NumberField
          label=""
          value={opacity}
          onCommit={onOpacityChange}
          suffix="%"
          min={0}
          max={100}
          readOnly={readOnly}
          className="ml-auto w-[64px] !bg-transparent !px-0"
        />
      )}
      {onToggleVisible && (
        <button
          type="button"
          aria-label={visible ? "Hide fill" : "Show fill"}
          onClick={onToggleVisible}
          className="flex h-5 w-5 items-center justify-center rounded text-chrome-dim hover:bg-surfaceHover hover:text-chrome-text"
        >
          <EyeGlyph open={visible} />
        </button>
      )}
      {onRemove && (
        <button
          type="button"
          aria-label="Remove"
          onClick={onRemove}
          className="flex h-5 w-5 items-center justify-center rounded text-chrome-dim hover:bg-surfaceHover hover:text-chrome-text"
        >
          <svg width="10" height="10" viewBox="0 0 10 10">
            <path d="M1 5h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </div>
  );
}

function EyeGlyph({ open }: { open: boolean }) {
  return open ? (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M2 2l20 20M9.9 4.2A10.9 10.9 0 0 1 12 4c6.5 0 10 8 10 8a17 17 0 0 1-3.3 4.6M6.6 6.6C3.7 8.6 2 12 2 12s3.5 8 10 8c1.7 0 3.2-.4 4.5-1" />
    </svg>
  );
}

export function Checkbox({
  checked,
  onChange,
  label,
  inert = false,
}: {
  checked: boolean;
  onChange?: (v: boolean) => void;
  label: string;
  inert?: boolean;
}) {
  return (
    <label
      className={`flex items-center gap-2 text-[11px] ${inert ? "cursor-default text-chrome-muted" : "cursor-pointer text-chrome-text"}`}
    >
      <span
        className={`flex h-3.5 w-3.5 items-center justify-center rounded-[3px] border ${
          checked ? "border-accent bg-accent text-white" : "border-chrome-dim/60 bg-panel"
        }`}
      >
        {checked && (
          <svg width="9" height="9" viewBox="0 0 12 12">
            <path d="M2.5 6.5l2.5 2.5 4.5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        )}
      </span>
      <input
        type="checkbox"
        className="sr-only"
        checked={checked}
        disabled={inert}
        onChange={(e) => onChange?.(e.target.checked)}
      />
      {label}
    </label>
  );
}

export function Divider() {
  return <div className="h-px w-full bg-border" />;
}

/** Closes when clicking outside or pressing Escape. */
export function useDismiss(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    function onDoc(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    }
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey, true);
    };
  }, [open, onClose]);
  return ref;
}

export function MenuList({
  items,
  className = "",
}: {
  items: { label: string; hint?: string; onClick?: () => void; href?: string; danger?: boolean; divider?: boolean }[];
  className?: string;
}) {
  return (
    <div className={`min-w-[200px] rounded-lg border border-border bg-panel py-1 shadow-pop animate-pop-in ${className}`}>
      {items.map((item, i) =>
        item.divider ? (
          <div key={i} className="my-1 h-px bg-border" />
        ) : (
          <MenuRow key={i} {...item} />
        )
      )}
    </div>
  );
}

function MenuRow({
  label,
  hint,
  onClick,
  href,
  danger,
}: {
  label: string;
  hint?: string;
  onClick?: () => void;
  href?: string;
  danger?: boolean;
}) {
  const cls = `flex w-full items-center justify-between gap-6 px-3 py-1.5 text-left text-[12px] ${
    danger ? "text-red-600 hover:bg-red-50" : "text-chrome-text hover:bg-accent hover:text-white"
  }`;
  const inner = (
    <>
      <span>{label}</span>
      {hint && <span className="text-[10.5px] opacity-60">{hint}</span>}
    </>
  );
  if (href)
    return (
      <a href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer" onClick={onClick} className={cls}>
        {inner}
      </a>
    );
  return (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}
