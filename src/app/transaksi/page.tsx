'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';

export default function TransaksiPage() {
  const {
    entity,
    fmt,
    getFilteredTxs,
    setApprovalThreshold,
    openTxModal,
    approveTransaction,
    setJrnDetailId,
  } = useErp();

  const [typeFilter, setTypeFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const types = ['ALL', 'PENDING_APPROVAL', 'pemasukan', 'pengeluaran', 'transfer', 'reversal'];
  const list = getFilteredTxs(entity)
    .filter((tx) => {
      const matchType =
        typeFilter === 'ALL' ||
        (typeFilter === 'PENDING_APPROVAL' ? tx.status === 'PENDING_APPROVAL' : tx.type === typeFilter);
      const q = search.toLowerCase();
      const matchQ = !q || tx.id.toLowerCase().includes(q) || tx.note.toLowerCase().includes(q);
      return matchType && matchQ;
    })
    .slice()
    .reverse();

  return (
    <div className="space-y-6">
      <div className="reveal-item flex items-center justify-between gap-4">
        <div>
          <h1 className="font-bold text-xl text-slate-900">Jurnal Umum, Approval Workflow &amp; Audit Trail</h1>
          <p className="text-xs text-slate-500">
            Limit persetujuan otomatis: <b className="font-mono text-slate-800">{fmt(entity.approvalThreshold)}</b>.
            Transaksi di atas limit memerlukan persetujuan Owner.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-xl text-xs">
            <span className="text-slate-500">Limit Approval:</span>
            <select
              value={entity.approvalThreshold}
              onChange={(e) => setApprovalThreshold(Number(e.target.value))}
              className="font-mono font-bold text-slate-900 bg-transparent"
            >
              <option value={2000000}>Rp 2.000.000</option>
              <option value={5000000}>Rp 5.000.000</option>
              <option value={10000000}>Rp 10.000.000</option>
              <option value={25000000}>Rp 25.000.000</option>
            </select>
          </div>
          <button
            type="button"
            onClick={() => openTxModal('pemasukan')}
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
          >
            + Catat Transaksi
          </button>
        </div>
      </div>

      <div className="saas-card rounded-2xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-3">
          <div className="flex gap-1.5">
            {types.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize ${
                  typeFilter === t ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                {t === 'ALL' ? 'Semua' : t === 'PENDING_APPROVAL' ? 'Menunggu Approval' : t}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari no. jurnal / memo..."
            className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg w-64"
          />
        </div>

        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase text-slate-500">
              <th className="py-3 px-4">ID Jurnal</th>
              <th className="py-3 px-4">Keterangan &amp; Baris Akun</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Total Debit/Kredit</th>
              <th className="py-3 px-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {list.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-slate-400">
                  Tidak ada jurnal yang cocok.
                </td>
              </tr>
            ) : (
              list.map((tx) => {
                const total = tx.entries.reduce((s, e) => s + Number(e.debit || 0), 0);
                const isExpanded = !!expanded[tx.id];
                const badgeCls =
                  tx.status === 'POSTED'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : tx.status === 'PENDING_APPROVAL'
                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                    : 'bg-rose-50 text-rose-700 border-rose-200';
                return (
                  <tr key={tx.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-mono align-top whitespace-nowrap">
                      <div className="font-semibold text-slate-900">{tx.id}</div>
                      <div className="text-slate-400">
                        {tx.date} • {tx.branch}
                      </div>
                    </td>
                    <td className="py-3 px-4 align-top">
                      <div
                        onClick={() => setExpanded((prev) => ({ ...prev, [tx.id]: !prev[tx.id] }))}
                        className="cursor-pointer font-semibold text-slate-900 hover:text-emerald-700 flex items-center gap-1.5"
                      >
                        <span>{isExpanded ? '▾' : '▸'}</span>
                        <span>{tx.note}</span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">Oleh: {tx.user}</div>
                      {isExpanded && (
                        <div className="mt-2 p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1 font-mono text-[11px]">
                          {tx.entries.map((e, idx) => {
                            const a = entity.accounts.find((x) => x.id === e.accId);
                            return (
                              <div
                                key={idx}
                                className={`flex justify-between ${
                                  e.credit > 0 ? 'pl-4 text-slate-500' : 'text-slate-800 font-semibold'
                                }`}
                              >
                                <span>{a ? `${a.code} ${a.name}` : e.accId}</span>
                                <span>{e.debit > 0 ? `D ${fmt(e.debit)}` : `K ${fmt(e.credit)}`}</span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-4 align-top whitespace-nowrap">
                      <span className={`px-2 py-0.5 rounded-md border text-[10px] font-semibold ${badgeCls}`}>
                        {tx.status === 'PENDING_APPROVAL' ? 'MENUNGGU APPROVAL' : tx.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-mono font-bold tabular-nums align-top whitespace-nowrap">
                      {fmt(total)}
                    </td>
                    <td className="py-3 px-4 text-center align-top whitespace-nowrap">
                      {tx.status === 'PENDING_APPROVAL' ? (
                        <div className="inline-flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => approveTransaction(tx.id, true)}
                            className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold"
                          >
                            Setujui
                          </button>
                          <button
                            type="button"
                            onClick={() => approveTransaction(tx.id, false)}
                            className="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-[11px] font-semibold"
                          >
                            Tolak
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setJrnDetailId(tx.id)}
                          className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-[11px] font-semibold text-slate-700"
                        >
                          Detail / Void
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
