'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';

export function BarcodeModal() {
  const { barcodeSkuId, setBarcodeSkuId, entity, fmt } = useErp();

  if (!barcodeSkuId) return null;
  const item = entity.inventory.find((i) => i.id === barcodeSkuId);
  if (!item) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) setBarcodeSkuId(null);
      }}
      className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white w-full max-w-sm rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900">Label Barcode EAN-13 / SKU</h3>
          <button
            type="button"
            onClick={() => setBarcodeSkuId(null)}
            className="w-7 h-7 rounded-lg hover:bg-slate-100 text-slate-500 text-xs"
          >
            ✕
          </button>
        </div>
        <div className="p-5 flex flex-col items-center text-center space-y-3">
          <div className="w-full p-4 rounded-xl border-2 border-dashed border-slate-300 bg-white space-y-2">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{entity.name}</div>
            <div className="font-bold text-sm text-slate-900">{item.name}</div>
            <div className="barcode-bars w-full my-2" />
            <div className="font-mono font-bold text-xs tracking-widest text-slate-900">{item.barcode}</div>
            <div className="flex justify-between text-[11px] font-mono pt-1 border-t border-slate-100">
              <span>{item.sku}</span>
              <span className="font-bold text-emerald-700">{fmt(item.retailPrice)}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="w-full py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold"
          >
            Cetak Stiker Barcode
          </button>
        </div>
      </div>
    </div>
  );
}
