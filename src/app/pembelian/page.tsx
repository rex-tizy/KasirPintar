'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';

export default function PembelianPage() {
  const { entity, fmt, fmtCompact, setReturnModalKind, setNewPoOpen, convertPurchaseStage, payBill } = useErp();

  const meta = {
    PO: { label: '1. Purchase Order (PO)', badge: 'bg-slate-100 text-slate-700', next: 'Konversi ke Penerimaan Barang →' },
    RECEIVED: {
      label: '2. Penerimaan Barang',
      badge: 'bg-sky-50 text-sky-700 border border-sky-200',
      next: 'Konversi ke Tagihan Pembelian →',
    },
    BILL: { label: '3. Tagihan Hutang', badge: 'bg-amber-50 text-amber-800 border border-amber-200', next: null },
  };
  const purchaseReturns = entity.returns.filter((r) => r.kind === 'PURCHASE');

  return (
    <div className="space-y-6">
      <div className="reveal-item flex items-center justify-between gap-3">
        <div>
          <h1 className="font-bold text-xl text-slate-900">Pembelian &amp; Tagihan Supplier</h1>
          <p className="text-xs text-slate-500">
            Purchase Order (PO) → Penerimaan Barang → Tagihan Hutang &amp; Debit Note Retur.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setReturnModalKind('PURCHASE')}
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-rose-700 text-xs font-semibold"
          >
            ↩ Retur Pembelian (Debit Note)
          </button>
          <button
            type="button"
            onClick={() => setNewPoOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold"
          >
            + Buat PO Baru
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {entity.purchaseDocs.length === 0 ? (
          <div className="col-span-2 saas-card p-8 rounded-2xl text-center text-xs text-slate-400">
            Belum ada dokumen pembelian.
          </div>
        ) : (
          entity.purchaseDocs.map((doc) => {
            const st = meta[doc.stage];
            const rem = Math.max(0, doc.total - doc.paid);
            return (
              <div key={doc.id} className="saas-card rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold ${st.badge}`}>{st.label}</span>
                  <span className="text-xs text-slate-500">
                    Gudang: <b>{doc.warehouse}</b>
                  </span>
                </div>
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h3 className="font-bold text-sm text-slate-900">{doc.supplier}</h3>
                    <p className="text-xs font-mono text-slate-500">
                      {doc.id} • Tempo: {doc.dueDate}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold font-mono tabular-nums text-slate-900">{fmt(doc.total)}</div>
                    {doc.stage === 'BILL' && (
                      <span className={`text-[11px] font-semibold ${rem === 0 ? 'text-emerald-600' : 'text-amber-700'}`}>
                        {rem === 0 ? '✓ Lunas' : 'Sisa: ' + fmt(rem)}
                      </span>
                    )}
                  </div>
                </div>
                <div className="pt-2.5 border-t border-slate-100">
                  {st.next && (
                    <button
                      type="button"
                      onClick={() => convertPurchaseStage(doc.id)}
                      className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold"
                    >
                      {st.next}
                    </button>
                  )}
                  {doc.stage === 'BILL' && rem > 0 && (
                    <button
                      type="button"
                      onClick={() => payBill(doc.id)}
                      className="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                    >
                      Bayar Hutang ({fmtCompact(rem)})
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {purchaseReturns.length > 0 && (
        <div className="saas-card rounded-2xl p-5 space-y-2.5">
          <h3 className="font-bold text-sm text-slate-900">Debit Note / Retur Pembelian Diterbitkan</h3>
          <div className="divide-y divide-slate-100 text-xs">
            {purchaseReturns.map((r) => (
              <div key={r.id} className="py-2 flex items-center justify-between gap-2">
                <div>
                  <span className="font-mono font-bold text-amber-700">{r.id}</span> (Ref {r.refId}) • <b>{r.party}</b> —{' '}
                  {r.qty}x {r.item} <span className="text-slate-400">({r.reason})</span>
                </div>
                <div className="font-mono font-bold text-amber-700 shrink-0">-{fmt(r.amount)}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
