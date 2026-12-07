'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';

export function NewAccountModal() {
  const { newAccountOpen, setNewAccountOpen, createCashAccount } = useErp();
  const [name, setName] = useState('');
  const [channel, setChannel] = useState<'Bank' | 'Tunai' | 'E-Wallet'>('Bank');
  const [no, setNo] = useState('');
  const [bal, setBal] = useState('10000000');

  if (!newAccountOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    createCashAccount({ name: name.trim(), channel, no: no.trim(), bal: Number(bal) || 0 });
    setName('');
    setNo('');
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) setNewAccountOpen(false);
      }}
      className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900">Tambah Akun Kas / Bank &amp; Saldo Awal</h3>
          <button
            type="button"
            onClick={() => setNewAccountOpen(false)}
            className="w-7 h-7 rounded-lg hover:bg-slate-100 text-slate-500 text-xs"
          >
            ✕
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-3.5 text-xs">
          <div>
            <label className="block font-medium text-slate-600 mb-1">Nama Rekening / Dompet</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Bank BNI Giro Operasional"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-slate-600 mb-1">Kanal</label>
              <select
                value={channel}
                onChange={(e) => setChannel(e.target.value as 'Bank' | 'Tunai' | 'E-Wallet')}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              >
                <option value="Bank">Bank</option>
                <option value="Tunai">Tunai</option>
                <option value="E-Wallet">E-Wallet / QRIS</option>
              </select>
            </div>
            <div>
              <label className="block font-medium text-slate-600 mb-1">No. Rekening</label>
              <input
                type="text"
                value={no}
                onChange={(e) => setNo(e.target.value)}
                placeholder="0899-1122-33"
                className="w-full px-3 py-2 font-mono bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>
          <div>
            <label className="block font-medium text-slate-600 mb-1">Saldo Awal (IDR)</label>
            <input
              type="number"
              min="0"
              value={bal}
              onChange={(e) => setBal(e.target.value)}
              className="w-full px-3 py-2 font-mono font-bold bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setNewAccountOpen(false)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 font-semibold text-slate-600"
            >
              Batal
            </button>
            <button type="submit" className="px-4 py-2 rounded-xl bg-slate-900 text-white font-semibold">
              Simpan Rekening
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
