"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, CornerDownLeft } from "lucide-react";

export interface Command {
  id: string;
  label: string;
  group: string;
  hint?: string;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  commands: Command[];
}

export default function CommandPalette({ open, onClose, commands }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setIndex(0);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.group} ${c.label}`.toLowerCase().includes(q));
  }, [commands, query]);

  useEffect(() => {
    setIndex(0);
  }, [results.length]);

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-index="${index}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [index]);

  if (!open) return null;

  const run = (c: Command) => {
    onClose();
    c.run();
  };

  let lastGroup = "";

  return (
    <div
      className="absolute inset-0 z-[60] flex items-start justify-center bg-black/20 px-4 pt-[12vh] backdrop-blur-[1px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[520px] overflow-hidden rounded-xl border border-border bg-panel shadow-pop animate-pop-in">
        <div className="flex items-center gap-2 border-b border-border px-3">
          <Search size={15} className="text-chrome-dim" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              e.stopPropagation();
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setIndex((i) => Math.min(results.length - 1, i + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setIndex((i) => Math.max(0, i - 1));
              } else if (e.key === "Enter") {
                e.preventDefault();
                const c = results[index];
                if (c) run(c);
              } else if (e.key === "Escape") {
                onClose();
              }
            }}
            placeholder="Jump to a frame, switch tools, zoom, share…"
            className="h-11 w-full bg-transparent text-[13.5px] text-chrome-text outline-none placeholder:text-chrome-dim"
          />
          <kbd className="kbd">esc</kbd>
        </div>
        <div ref={listRef} className="chrome-scroll max-h-[50vh] overflow-y-auto py-1.5">
          {results.length === 0 && (
            <div className="px-4 py-6 text-center text-[12px] text-chrome-dim">Nothing matches “{query}”.</div>
          )}
          {results.map((c, i) => {
            const showGroup = c.group !== lastGroup;
            lastGroup = c.group;
            const active = i === index;
            return (
              <div key={c.id}>
                {showGroup && (
                  <div className="px-4 pb-1 pt-2 text-[10.5px] font-semibold uppercase tracking-wide text-chrome-dim">
                    {c.group}
                  </div>
                )}
                <button
                  type="button"
                  data-index={i}
                  onMouseEnter={() => setIndex(i)}
                  onClick={() => run(c)}
                  className={`flex w-full items-center gap-3 px-4 py-2 text-left text-[12.5px] ${
                    active ? "bg-accent-bg text-chrome-text" : "text-chrome-text"
                  }`}
                >
                  <span className="flex-1">{c.label}</span>
                  {c.hint && <kbd className="kbd">{c.hint}</kbd>}
                  {active && <CornerDownLeft size={12} className="text-chrome-dim" />}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
