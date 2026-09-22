"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Trash2, X } from "lucide-react";
import type { CommentAnnotation, Point } from "@/lib/editor/types";

interface CommentLayerProps {
  comments: CommentAnnotation[];
  offset: Point;
  zoom: number;
  openId: string | null;
  onOpen: (id: string | null) => void;
  onPost: (id: string, text: string) => void;
  onDelete: (id: string) => void;
  onToggleResolved: (id: string) => void;
  onPinPointerDown: (id: string, e: React.PointerEvent) => void;
}

function timeAgo(ts: number) {
  const s = Math.max(1, Math.round((Date.now() - ts) / 1000));
  if (s < 60) return "just now";
  const m = Math.round(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.round(h / 24)}d ago`;
}

// Pins are drawn in screen space so they keep their size at every zoom,
// exactly like Figma's comment bubbles.
export default function CommentLayer({
  comments,
  offset,
  zoom,
  openId,
  onOpen,
  onPost,
  onDelete,
  onToggleResolved,
  onPinPointerDown,
}: CommentLayerProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      {comments.map((c, i) => {
        if (!c.visible) return null;
        const sx = offset.x + c.x * zoom;
        const sy = offset.y + c.y * zoom;
        const open = openId === c.id;
        return (
          <div key={c.id} className="absolute" style={{ left: sx, top: sy }}>
            <button
              type="button"
              aria-label={`Comment ${i + 1}`}
              onPointerDown={(e) => onPinPointerDown(c.id, e)}
              onClick={(e) => {
                e.stopPropagation();
                onOpen(open ? null : c.id);
              }}
              className={`comment-pin pointer-events-auto absolute -translate-y-full flex h-7 w-7 items-center justify-center border-2 border-white text-[11px] font-semibold text-white shadow-float transition-transform hover:scale-105 ${
                c.resolved ? "bg-chrome-dim" : "bg-accent"
              } ${open ? "scale-105 ring-2 ring-accent/40" : ""}`}
              style={{ left: 0, top: 0 }}
            >
              {i + 1}
            </button>
            {open && (
              <CommentPopover
                comment={c}
                onClose={() => onOpen(null)}
                onPost={(t) => onPost(c.id, t)}
                onDelete={() => onDelete(c.id)}
                onToggleResolved={() => onToggleResolved(c.id)}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function CommentPopover({
  comment,
  onClose,
  onPost,
  onDelete,
  onToggleResolved,
}: {
  comment: CommentAnnotation;
  onClose: () => void;
  onPost: (text: string) => void;
  onDelete: () => void;
  onToggleResolved: () => void;
}) {
  const isNew = comment.text.trim() === "";
  const [text, setText] = useState(comment.text);
  const areaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isNew) areaRef.current?.focus();
  }, [isNew]);

  return (
    <div
      className="pointer-events-auto absolute left-9 top-0 w-[260px] -translate-y-full rounded-xl border border-border bg-panel p-3 shadow-pop animate-pop-in"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="mb-2 flex items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-accent to-violet-500 text-[10px] font-semibold text-white">
          {comment.author.slice(0, 1).toUpperCase()}
        </span>
        <span className="text-[12px] font-medium text-chrome-text">{comment.author}</span>
        {!isNew && <span className="text-[11px] text-chrome-dim">{timeAgo(comment.createdAt)}</span>}
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="ml-auto flex h-6 w-6 items-center justify-center rounded text-chrome-dim hover:bg-surface hover:text-chrome-text"
        >
          <X size={13} />
        </button>
      </div>

      {isNew ? (
        <>
          <textarea
            ref={areaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              e.stopPropagation();
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                if (text.trim()) onPost(text.trim());
              }
              if (e.key === "Escape") onDelete();
            }}
            placeholder="Add a comment… (Enter to post)"
            rows={3}
            className="w-full resize-none rounded-md border border-border bg-shell px-2.5 py-2 text-[12.5px] text-chrome-text outline-none placeholder:text-chrome-dim focus:border-accent"
          />
          <div className="mt-2 flex justify-end gap-1.5">
            <button
              type="button"
              onClick={onDelete}
              className="rounded-md px-2.5 py-1 text-[12px] text-chrome-muted hover:bg-surface"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!text.trim()}
              onClick={() => onPost(text.trim())}
              className="rounded-md bg-accent px-3 py-1 text-[12px] font-medium text-white disabled:opacity-40"
            >
              Post
            </button>
          </div>
        </>
      ) : (
        <>
          <p className={`whitespace-pre-wrap text-[12.5px] leading-relaxed ${comment.resolved ? "text-chrome-dim line-through" : "text-chrome-text"}`}>
            {comment.text}
          </p>
          <div className="mt-2.5 flex items-center justify-between border-t border-border pt-2">
            <button
              type="button"
              onClick={onToggleResolved}
              className={`flex items-center gap-1 rounded-md px-2 py-1 text-[11.5px] ${
                comment.resolved ? "text-chrome-muted hover:bg-surface" : "text-accent hover:bg-accent-bg"
              }`}
            >
              <Check size={12} /> {comment.resolved ? "Reopen" : "Resolve"}
            </button>
            <button
              type="button"
              onClick={onDelete}
              className="flex items-center gap-1 rounded-md px-2 py-1 text-[11.5px] text-chrome-muted hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 size={12} /> Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}
