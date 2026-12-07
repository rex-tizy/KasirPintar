'use client';

import React, { useEffect, useState } from 'react';
import { useErp } from '@/context/ErpContext';

export function NewPoModal() {
  const { newPoOpen, setNewPoOpen, entity, createPO } = useErp();
  const [supplier, setSupplier] = useState('');
  const [warehouse, setWarehouse] = useState('Gudang Utama');
  const [total, setTotal] = useState('9500000');

  useEffect(() => {
    if (newPoOpen) {
      setSupplier(entity.suppliers[0]?.name || 'PT Mitra Pemasok Umum');
    }
  }, [newPoOpen, entity.suppliers]);

  if (!newPoOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createPO({ supplier, warehouse, total: Number(total) || 1000 });
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) setNewPoOpen(false);
      }}
      className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900">Buat Purchase Order (PO) Baru</h3>
          <button
            type="button"
            onClick={() => setNewPoOpen(false)}
            className="w-7 h-7 rounded-lg hover:bg-slate-100 text-slate-500 text-xs"
          >
            ✕
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-3.5 text-xs">
          <div>
            <label className="block font-medium text-slate-600 mb-1">Pilih Mitra Supplier</label>
            <select
              value={supplier}
              onChange={(e) => setSupplier(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
            >
              {entity.suppliers.length > 0 ? (
                entity.suppliers.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))
              ) : (
                <option value="PT Mitra Pemasok Umum">PT Mitra Pemasok Umum</option>
              )}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-slate-600 mb-1">Gudang Penerima</label>
              <select
                value={warehouse}
                onChange={(e) => setWarehouse(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              >
                <option value="Gudang Utama">Gudang Utama</option>
                <option value="Toko Depan">Toko Depan</option>
                <option value="Gudang Cabang">Gudang Cabang</option>
              </select>
            </div>
            <div>
              <label className="block font-medium text-slate-600 mb-1">Total Nilai PO (IDR)</label>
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
              onClick={() => setNewPoOpen(false)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 font-semibold text-slate-600"
            >
              Batal
            </button>
            <button type="submit" className="px-4 py-2 rounded-xl bg-slate-900 text-white font-semibold">
              Terbitkan PO
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
