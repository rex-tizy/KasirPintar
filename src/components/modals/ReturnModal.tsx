'use client';

import React, { useEffect, useState } from 'react';
import { useErp } from '@/context/ErpContext';

export function ReturnModal() {
  const { returnModalKind, setReturnModalKind, entity, submitReturn } = useErp();
  const [refId, setRefId] = useState('');
  const [skuId, setSkuId] = useState('');
  const [qty, setQty] = useState('2');
  const [reason, setReason] = useState('');

  useEffect(() => {
    if (!returnModalKind) return;
    const docs = returnModalKind === 'SALES' ? entity.salesDocs : entity.purchaseDocs;
    setRefId(docs[0]?.id || 'MANUAL-REF');
    setSkuId(entity.inventory[0]?.id || '');
    setQty('2');
    setReason('');
  }, [returnModalKind, entity.salesDocs, entity.purchaseDocs, entity.inventory]);

  if (!returnModalKind) return null;

  const docs = returnModalKind === 'SALES' ? entity.salesDocs : entity.purchaseDocs;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitReturn({
      kind: returnModalKind,
      refId,
      skuId,
      qty: Number(qty) || 1,
      reason: reason.trim(),
    });
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) setReturnModalKind(null);
      }}
      className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-sm text-slate-900">
              {returnModalKind === 'SALES' ? 'Retur Penjualan (Credit Note)' : 'Retur Pembelian (Debit Note)'}
            </h3>
            <p className="text-[11px] text-slate-500">Otomatis menyesuaikan stok gudang &amp; nilai tagihan</p>
          </div>
          <button
            type="button"
            onClick={() => setReturnModalKind(null)}
            className="w-7 h-7 rounded-lg hover:bg-slate-100 text-slate-500 text-xs"
          >
            ✕
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-3.5 text-xs">
          <div>
            <label className="block font-medium text-slate-600 mb-1">Dokumen Referensi</label>
            <select
              value={refId}
              onChange={(e) => setRefId(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
            >
              {docs.length > 0 ? (
                docs.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.id} — {'customer' in d ? d.customer : d.supplier}
                  </option>
                ))
              ) : (
                <option value="MANUAL-REF">Dokumen Manual</option>
              )}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-slate-600 mb-1">Produk</label>
              <select
                value={skuId}
                onChange={(e) => setSkuId(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              >
                {entity.inventory.map((i) => (
                  <option key={i.id} value={i.id}>
                    {i.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-medium text-slate-600 mb-1">Qty Retur</label>
              <input
                type="number"
                min="1"
                required
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                className="w-full px-3 py-2 font-mono font-bold bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>
          <div>
            <label className="block font-medium text-slate-600 mb-1">Alasan Retur</label>
            <input
              type="text"
              required
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Kemasan rusak / salah kirim varian"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setReturnModalKind(null)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 font-semibold text-slate-600"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold"
            >
              Terbitkan Nota Retur
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
