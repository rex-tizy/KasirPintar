'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';

export function JournalDetailModal() {
  const { jrnDetailId, setJrnDetailId, entity, fmt, voidTransaction } = useErp();

  if (!jrnDetailId) return null;
  const tx = entity.transactions.find((t) => t.id === jrnDetailId);
  if (!tx) return null;

  const canVoid = tx.status === 'POSTED' && tx.type !== 'reversal';

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) setJrnDetailId(null);
      }}
      className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-sm text-slate-900">Rincian Jurnal Buku Besar</h3>
            <p className="text-[11px] font-mono text-slate-500">
              {tx.id} • {tx.date} • Cabang {tx.branch}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setJrnDetailId(null)}
            className="w-7 h-7 rounded-lg hover:bg-slate-100 text-slate-500 text-xs"
          >
            ✕
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-500">Keterangan:</span>
              <b className="text-slate-900">{tx.note}</b>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Dibuat oleh:</span>
              <span className="font-medium">{tx.user || 'Sistem'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Status:</span>
              <b className={tx.status === 'POSTED' ? 'text-emerald-600' : 'text-rose-600'}>{tx.status}</b>
            </div>
          </div>

          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <table className="w-full text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
                <tr>
                  <th className="py-2 px-3 text-left">Akun COA</th>
                  <th className="py-2 px-3 text-right">Debit</th>
                  <th className="py-2 px-3 text-right">Kredit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono">
                {tx.entries.map((e, idx) => {
                  const acc = entity.accounts.find((a) => a.id === e.accId);
                  return (
                    <tr key={idx}>
                      <td className={`py-2 px-3 font-sans ${e.credit > 0 ? 'pl-6 text-slate-600' : 'font-semibold text-slate-900'}`}>
                        {acc ? `${acc.code} ${acc.name}` : e.accId}
                      </td>
                      <td className="py-2 px-3 text-right tabular-nums text-emerald-700">
                        {e.debit > 0 ? fmt(e.debit) : '-'}
                      </td>
                      <td className="py-2 px-3 text-right tabular-nums text-rose-700">
                        {e.credit > 0 ? fmt(e.credit) : '-'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {canVoid && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 space-y-2">
              <p className="text-xs text-rose-800">
                <b>Audit Trail:</b> Void akan menerbitkan <b>Jurnal Pembalik (Reversal Entry)</b> tanpa menghapus jejak historis.
              </p>
              <button
                type="button"
                onClick={() => voidTransaction(tx.id)}
                className="w-full py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold"
              >
                Void (Terbitkan Jurnal Pembalik)
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
