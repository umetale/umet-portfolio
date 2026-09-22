"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Annotation, Point } from "./types";

export interface EditorDoc {
  annotations: Annotation[];
  /** Canvas offsets applied to content layers, in document units, keyed by data-layer-id. */
  offsets: Record<string, Point>;
  /** Frame order per page; a page without an entry uses its own default order. */
  order: Record<string, string[]>;
}

const KEY = "umet-portfolio.doc.v2";
const LEGACY_KEY = "umet-portfolio.annotations.v1";
const HISTORY_LIMIT = 60;
const EMPTY: EditorDoc = { annotations: [], offsets: {}, order: {} };

function load(): EditorDoc {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return {
        annotations: Array.isArray(p?.annotations) ? p.annotations : [],
        offsets: p?.offsets && typeof p.offsets === "object" ? p.offsets : {},
        order: p?.order && typeof p.order === "object" ? p.order : {},
      };
    }
    const legacy = window.localStorage.getItem(LEGACY_KEY);
    if (legacy) {
      const arr = JSON.parse(legacy);
      if (Array.isArray(arr)) return { ...EMPTY, annotations: arr };
    }
  } catch {
    // Unreadable storage (private mode, corrupt JSON) — start clean.
  }
  return EMPTY;
}

function save(doc: EditorDoc) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(doc));
  } catch {
    // Storage can be unavailable or full — edits just won't persist.
  }
}

/**
 * The visitor's edits: annotations, layer positions and frame order, behind a
 * single undo history so ⌘Z walks back through every kind of change in order.
 */
export function useEditorDoc() {
  // Read storage during the first client render: loading in an effect instead
  // would let the save effect below write the empty starting state over it.
  const [doc, setDoc] = useState<EditorDoc>(() => (typeof window === "undefined" ? EMPTY : load()));
  const past = useRef<EditorDoc[]>([]);
  const future = useRef<EditorDoc[]>([]);
  const current = useRef<EditorDoc>(doc);
  const skipFirstSave = useRef(true);
  const [, setHistoryTick] = useState(0);

  useEffect(() => {
    current.current = doc;
    if (skipFirstSave.current) {
      skipFirstSave.current = false;
      return;
    }
    save(doc);
  }, [doc]);

  /** Snapshot the current state so the next change can be undone. */
  const checkpoint = useCallback(() => {
    past.current.push(current.current);
    if (past.current.length > HISTORY_LIMIT) past.current.shift();
    future.current = [];
    setHistoryTick((t) => t + 1);
  }, []);

  const apply = useCallback(
    (updater: (prev: EditorDoc) => EditorDoc, record = true) => {
      if (record) checkpoint();
      setDoc(updater);
    },
    [checkpoint]
  );

  const add = useCallback(
    (a: Annotation) => apply((d) => ({ ...d, annotations: [...d.annotations, a] })),
    [apply]
  );

  const update = useCallback(
    (id: string, patch: Partial<Annotation> | ((a: Annotation) => Annotation), record = true) =>
      apply(
        (d) => ({
          ...d,
          annotations: d.annotations.map((a) =>
            a.id === id ? (typeof patch === "function" ? patch(a) : ({ ...a, ...patch } as Annotation)) : a
          ),
        }),
        record
      ),
    [apply]
  );

  const remove = useCallback(
    (id: string) => apply((d) => ({ ...d, annotations: d.annotations.filter((a) => a.id !== id) })),
    [apply]
  );

  const clear = useCallback(() => apply((d) => ({ ...d, annotations: [] })), [apply]);

  const setOffset = useCallback(
    (id: string, p: Point, record = true) =>
      apply((d) => ({ ...d, offsets: { ...d.offsets, [id]: p } }), record),
    [apply]
  );

  const resetOffset = useCallback(
    (id: string) =>
      apply((d) => {
        if (!d.offsets[id]) return d;
        const offsets = { ...d.offsets };
        delete offsets[id];
        return { ...d, offsets };
      }),
    [apply]
  );

  const resetAllOffsets = useCallback(() => apply((d) => ({ ...d, offsets: {} })), [apply]);

  const setOrder = useCallback(
    (page: string, ids: string[]) => apply((d) => ({ ...d, order: { ...d.order, [page]: ids } })),
    [apply]
  );

  const undo = useCallback(() => {
    const prev = past.current.pop();
    if (!prev) return false;
    future.current.push(current.current);
    setDoc(prev);
    setHistoryTick((t) => t + 1);
    return true;
  }, []);

  const redo = useCallback(() => {
    const next = future.current.pop();
    if (!next) return false;
    past.current.push(current.current);
    setDoc(next);
    setHistoryTick((t) => t + 1);
    return true;
  }, []);

  return {
    annotations: doc.annotations,
    offsets: doc.offsets,
    order: doc.order,
    add,
    update,
    remove,
    clear,
    setOffset,
    resetOffset,
    resetAllOffsets,
    setOrder,
    undo,
    redo,
    checkpoint,
    canUndo: past.current.length > 0,
    canRedo: future.current.length > 0,
  };
}
