'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';

export default function ManufakturPage() {
  const { entity, fmt, executeWorkOrder } = useErp();
  const [batches, setBatches] = useState<Record<string, number>>({});
  const boms = entity.manufacturing.boms;

  return (
    <div className="space-y-6">
      <div className="reveal-item">
        <h1 className="font-bold text-xl text-slate-900">Manufaktur &amp; Bill of Materials (BOM)</h1>
        <p className="text-xs text-slate-500">
          Konversi bahan baku + overhead menjadi barang jadi dengan HPP produksi otomatis.
        </p>
      </div>

      {boms.length === 0 ? (
        <div className="saas-card p-8 rounded-2xl text-center text-xs text-slate-400">
          Belum ada formula BOM pada entitas ini.
        </div>
      ) : (
        boms.map((bom) => {
          const matCost = bom.materials.reduce((s, m) => s + m.qty * m.cost, 0);
          const totalUnitCogs = matCost + bom.overhead;
          const batchVal = batches[bom.id] ?? 10;
          return (
            <div key={bom.id} className="saas-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="font-mono text-xs text-emerald-700 font-bold">{bom.id}</span>
                  <h3 className="font-bold text-base text-slate-900">{bom.name}</h3>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="1"
                    value={batchVal}
                    onChange={(e) =>
                      setBatches((prev) => ({ ...prev, [bom.id]: Math.max(1, Number(e.target.value) || 1) }))
                    }
                    className="w-20 px-2.5 py-2 text-xs font-mono font-bold bg-slate-50 border border-slate-200 rounded-xl text-center"
                  />
                  <button
                    type="button"
                    onClick={() => executeWorkOrder(bom.id, batchVal)}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                  >
                    Produksi Work Order
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 text-xs">
                {bom.materials.map((m) => (
                  <div key={m.skuId} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="font-semibold text-slate-800">{m.name}</div>
                    <div className="font-mono text-slate-500 mt-0.5">
                      {m.qty} unit × {fmt(m.cost)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-slate-100 flex justify-between text-xs font-mono">
                <span className="text-slate-500">
                  Bahan Baku: {fmt(matCost)} + Overhead: {fmt(bom.overhead)}
                </span>
                <span className="font-bold text-slate-900">HPP Barang Jadi / Unit: {fmt(totalUnitCogs)}</span>
              </div>
            </div>
          );
        })
      )}

      <div className="saas-card rounded-2xl p-5 space-y-3">
        <h3 className="font-bold text-sm text-slate-900">Riwayat Work Order Produksi</h3>
        <div className="divide-y divide-slate-100 text-xs">
          {entity.manufacturing.workOrders.map((wo) => (
            <div key={wo.id} className="py-2.5 flex items-center justify-between">
              <div>
                <span className="font-mono font-bold text-slate-900">{wo.id}</span> • {wo.bom} (
                <b>{wo.batch} batch</b>)
              </div>
              <div className="font-mono font-bold text-emerald-700">Total HPP: {fmt(wo.totalCogs)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
