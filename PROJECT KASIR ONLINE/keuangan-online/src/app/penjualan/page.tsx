'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';

export default function PenjualanPage() {
  const {
    entity,
    fmt,
    fmtCompact,
    setReturnModalKind,
    setNewQuoteOpen,
    convertSalesStage,
    markInvoicePaid,
    openPrintPreview,
  } = useErp();

  const meta = {
    QUOTATION: { label: '1. Penawaran', badge: 'bg-slate-100 text-slate-700', next: 'Konversi ke Surat Jalan →' },
    DELIVERY: {
      label: '2. Surat Jalan / Resi',
      badge: 'bg-sky-50 text-sky-700 border border-sky-200',
      next: 'Konversi ke Invoice & QRIS →',
    },
    INVOICE: { label: '3. Invoice Penjualan', badge: 'bg-emerald-50 text-emerald-700 border border-emerald-200', next: null },
  };
  const salesReturns = entity.returns.filter((r) => r.kind === 'SALES');

  return (
    <div className="space-y-6">
      <div className="reveal-item flex items-center justify-between gap-3">
        <div>
          <h1 className="font-bold text-xl text-slate-900">Penjualan &amp; Piutang Usaha</h1>
          <p className="text-xs text-slate-500">
            Alur 1-klik Penawaran → Surat Jalan → Invoice A4/Thermal, Link QRIS, &amp; Credit Note Retur.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setReturnModalKind('SALES')}
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-rose-700 text-xs font-semibold"
          >
            ↩ Retur Penjualan (Credit Note)
          </button>
          <button
            type="button"
            onClick={() => setNewQuoteOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
          >
            + Buat Penawaran
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {entity.salesDocs.length === 0 ? (
          <div className="col-span-2 saas-card p-8 rounded-2xl text-center text-xs text-slate-400">
            Belum ada dokumen penjualan.
          </div>
        ) : (
          entity.salesDocs.map((doc) => {
            const st = meta[doc.stage];
            const rem = Math.max(0, doc.total - doc.paid);
            const isPaid = rem === 0;
            return (
              <div key={doc.id} className="saas-card rounded-2xl p-5 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold ${st.badge}`}>{st.label}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                        doc.scale === 'Grosir'
                          ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      Skala: {doc.scale} ({doc.qty || 1} unit)
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-sm text-slate-900">{doc.customer}</h3>
                      <p className="text-xs text-slate-500">
                        PIC: <b>{doc.pic}</b> • <span className="font-mono">{doc.id}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold font-mono tabular-nums text-slate-900">{fmt(doc.total)}</div>
                      {doc.stage === 'INVOICE' && (
                        <span className={`text-[11px] font-semibold ${isPaid ? 'text-emerald-600' : 'text-rose-600'}`}>
                          {isPaid ? '✓ Lunas' : 'Piutang: ' + fmt(rem)}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="mt-3 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-xs flex justify-between">
                    <span className="text-slate-500">Kurir &amp; Resi:</span>
                    <span className="font-mono font-medium text-slate-800">
                      {doc.courier} ({doc.resi})
                    </span>
                  </div>
                </div>
                <div className="pt-2.5 border-t border-slate-100 flex gap-2">
                  {st.next && (
                    <button
                      type="button"
                      onClick={() => convertSalesStage(doc.id)}
                      className="flex-1 py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold"
                    >
                      {st.next}
                    </button>
                  )}
                  {doc.stage === 'INVOICE' && !isPaid && (
                    <button
                      type="button"
                      onClick={() => markInvoicePaid(doc.id)}
                      className="flex-1 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                    >
                      Lunasi ({fmtCompact(rem)})
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => openPrintPreview(doc.id, 'A4')}
                    className="py-2 px-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold"
                  >
                    Cetak A4 / Struk
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {salesReturns.length > 0 && (
        <div className="saas-card rounded-2xl p-5 space-y-2.5">
          <h3 className="font-bold text-sm text-slate-900">Credit Note / Retur Penjualan Diterbitkan</h3>
          <div className="divide-y divide-slate-100 text-xs">
            {salesReturns.map((r) => (
              <div key={r.id} className="py-2 flex items-center justify-between gap-2">
                <div>
                  <span className="font-mono font-bold text-rose-700">{r.id}</span> (Ref {r.refId}) • <b>{r.party}</b> —{' '}
                  {r.qty}x {r.item} <span className="text-slate-400">({r.reason})</span>
                </div>
                <div className="font-mono font-bold text-rose-700 shrink-0">-{fmt(r.amount)}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
