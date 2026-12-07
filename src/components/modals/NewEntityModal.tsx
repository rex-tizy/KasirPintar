'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';

export function NewEntityModal() {
  const { newEntityOpen, setNewEntityOpen, createEntity } = useErp();
  const [name, setName] = useState('');
  const [type, setType] = useState('Dagang & Retail');
  const [bal, setBal] = useState('50000000');

  if (!newEntityOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    createEntity(name.trim(), type, Number(bal) || 0);
    setName('');
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) setNewEntityOpen(false);
      }}
      className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-sm text-slate-900">Buat Entitas Usaha / Perusahaan Baru</h3>
            <p className="text-[11px] text-slate-500">Otomatis menghasilkan 12 akun COA standar Indonesia &amp; saldo awal</p>
          </div>
          <button
            type="button"
            onClick={() => setNewEntityOpen(false)}
            className="w-7 h-7 rounded-lg hover:bg-slate-100 text-slate-500 text-xs"
          >
            ✕
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-3.5 text-xs">
          <div>
            <label className="block font-medium text-slate-600 mb-1">Nama Perusahaan / Usaha</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: PT Sejahtera Mandiri"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block font-medium text-slate-600 mb-1">Sektor Industri &amp; Modul Bawaan</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
            >
              <option value="Dagang & Retail">Dagang &amp; Retail</option>
              <option value="Manufaktur & Pabrik">Manufaktur &amp; Pabrik (Aktifkan BOM)</option>
              <option value="Kontraktor & Konstruksi">Kontraktor &amp; Konstruksi (Aktifkan RAB)</option>
              <option value="Jasa & Konsultan">Jasa &amp; Konsultan</option>
            </select>
          </div>
          <div>
            <label className="block font-medium text-slate-600 mb-1">Setoran Modal Awal Bank (IDR)</label>
            <input
              type="number"
              min="0"
              required
              value={bal}
              onChange={(e) => setBal(e.target.value)}
              className="w-full px-3 py-2 font-mono font-bold bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setNewEntityOpen(false)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 font-semibold text-slate-600"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
            >
              Buat Entitas &amp; Generate COA
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
