'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';

export function NewQuoteModal() {
  const { newQuoteOpen, setNewQuoteOpen, createQuotation } = useErp();
  const [customer, setCustomer] = useState('');
  const [pic, setPic] = useState('');
  const [scale, setScale] = useState<'Grosir' | 'Eceran'>('Grosir');
  const [qty, setQty] = useState('20');
  const [total, setTotal] = useState('6800000');

  if (!newQuoteOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createQuotation({
      customer: customer.trim(),
      pic: pic.trim(),
      scale,
      qty: Number(qty) || 1,
      total: Number(total) || 1000,
    });
    setCustomer('');
    setPic('');
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) setNewQuoteOpen(false);
      }}
      className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900">Buat Penawaran Penjualan Baru</h3>
          <button
            type="button"
            onClick={() => setNewQuoteOpen(false)}
            className="w-7 h-7 rounded-lg hover:bg-slate-100 text-slate-500 text-xs"
          >
            ✕
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-3.5 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-slate-600 mb-1">Nama Pelanggan</label>
              <input
                type="text"
                required
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
                placeholder="PT Maju Makmur"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block font-medium text-slate-600 mb-1">Nama PIC</label>
              <input
                type="text"
                required
                value={pic}
                onChange={(e) => setPic(e.target.value)}
                placeholder="Ibu Sari"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block font-medium text-slate-600 mb-1">Skala Harga</label>
              <select
                value={scale}
                onChange={(e) => setScale(e.target.value as 'Grosir' | 'Eceran')}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              >
                <option value="Grosir">Grosir</option>
                <option value="Eceran">Eceran</option>
              </select>
            </div>
            <div>
              <label className="block font-medium text-slate-600 mb-1">Total Qty</label>
              <input
                type="number"
                min="1"
                required
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                className="w-full px-3 py-2 font-mono font-bold bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block font-medium text-slate-600 mb-1">Nilai Total (IDR)</label>
              <input
                type="number"
                min="1000"
                required
                value={total}
                onChange={(e) => setTotal(e.target.value)}
                className="w-full px-3 py-2 font-mono font-bold bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setNewQuoteOpen(false)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 font-semibold text-slate-600"
            >
              Batal
            </button>
            <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-semibold">
              Terbitkan Penawaran
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
