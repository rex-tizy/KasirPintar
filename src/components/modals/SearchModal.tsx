'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { ROUTE_META } from '@/lib/routes';
import { AppIcon } from '@/components/Icons';

export function SearchModal() {
  const { searchOpen, setSearchOpen, navigate, entity } = useErp();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  if (!searchOpen) return null;

  const q = query.toLowerCase();
  const items = Object.values(ROUTE_META).filter((item) => {
    if (item.path === '/manufaktur' && !entity.modules.manufaktur) return false;
    if (item.path === '/proyek' && !entity.modules.proyek) return false;
    return item.label.toLowerCase().includes(q) || item.path.toLowerCase().includes(q);
  });

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) setSearchOpen(false);
      }}
      className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs flex items-start justify-center pt-20 p-4"
    >
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-200 flex items-center gap-2.5">
          <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ketik nama modul ERP atau cabang Dashboard..."
            className="flex-1 text-xs bg-transparent border-none focus:outline-none text-slate-900"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-500"
          >
            ESC
          </button>
        </div>
        <div className="p-2 max-h-72 overflow-y-auto space-y-1 text-xs">
          {items.map((it) => (
            <button
              key={it.path}
              type="button"
              onClick={() => {
                navigate(it.path);
                setSearchOpen(false);
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-slate-100 text-left text-slate-800"
            >
              <span className="flex items-center gap-2.5 font-medium">
                <span className="text-slate-400">
                  <AppIcon name={it.icon} />
                </span>
                <span>{it.label}</span>
              </span>
              <span className="font-mono text-[10px] text-slate-400">Buka Tab ↵</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
