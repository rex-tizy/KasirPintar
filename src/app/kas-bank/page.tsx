'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';

export default function KasBankPage() {
  const { entity, fmt, getMetrics, getAccBalance, getFilteredTxs, openTxModal, setNewAccountOpen, toggleReconcile } =
    useErp();
  const [cashFilter, setCashFilter] = useState('ALL');

  const m = getMetrics(entity);
  const cashAccounts = entity.accounts.filter((a) => a.isCash);
  const selectedAcc = cashFilter === 'ALL' ? null : cashAccounts.find((a) => a.id === cashFilter) || null;

  let running = 0;
  const rows: {
    tx: (typeof entity.transactions)[number];
    acc: (typeof entity.accounts)[number];
    delta: number;
    running: number;
  }[] = [];

  getFilteredTxs(entity).forEach((tx) => {
    if (tx.status === 'PENDING_APPROVAL' || tx.status === 'REJECTED') return;
    tx.entries.forEach((e) => {
      const acc = entity.accounts.find((a) => a.id === e.accId);
      if (!acc || !acc.isCash) return;
      if (selectedAcc && acc.id !== selectedAcc.id) return;
      const delta = Number(e.debit || 0) - Number(e.credit || 0);
      running += delta;
      rows.push({ tx, acc, delta, running });
    });
  });

  return (
    <div className="space-y-6">
      <div className="reveal-item flex items-center justify-between gap-3">
        <div>
          <h1 className="font-bold text-xl text-slate-900">Kas &amp; Bank Realtime + Rekonsiliasi</h1>
          <p className="text-xs text-slate-500">Mutasi rekening multi-kas dengan Running Balance dan ceklis rekonsiliasi bank.</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => openTxModal('transfer')}
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold"
          >
            ⇄ Transfer Antar Kas
          </button>
          <button
            type="button"
            onClick={() => setNewAccountOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
          >
            + Akun Kas/Bank
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="saas-card p-4 rounded-xl">
          <div className="text-xs text-slate-500">Total Kas Masuk</div>
          <div className="text-lg font-extrabold font-mono text-emerald-700 mt-1">{fmt(m.income)}</div>
        </div>
        <div className="saas-card p-4 rounded-xl">
          <div className="text-xs text-slate-500">Total Kas Keluar</div>
          <div className="text-lg font-extrabold font-mono text-rose-600 mt-1">{fmt(m.expense)}</div>
        </div>
        <div className="saas-card p-4 rounded-xl">
          <div className="text-xs text-slate-500">Arus Kas Bersih (Net Cashflow)</div>
          <div className="text-lg font-extrabold font-mono text-slate-900 mt-1">{fmt(m.net)}</div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {cashAccounts.map((acc) => {
          const bal = getAccBalance(acc.id, entity);
          const active = cashFilter === acc.id;
          return (
            <div
              key={acc.id}
              onClick={() => setCashFilter(active ? 'ALL' : acc.id)}
              className={`saas-card cursor-pointer rounded-2xl p-4 transition ${
                active ? 'ring-2 ring-emerald-600 border-emerald-600 bg-emerald-50/30' : ''
              }`}
            >
              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span className="px-2 py-0.5 rounded bg-slate-100 font-medium">{acc.channel}</span>
                <span className="font-mono">{acc.code}</span>
              </div>
              <div className="font-bold text-sm text-slate-900 mt-2.5 truncate">{acc.name}</div>
              <div className="text-lg font-extrabold font-mono tabular-nums text-slate-900 mt-1 truncate">
                {fmt(bal)}
              </div>
              <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                {acc.no} {active ? '• Filter Aktif' : ''}
              </div>
            </div>
          );
        })}
      </div>

      <div className="saas-card rounded-2xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <div className="text-xs font-semibold text-slate-700">
            Buku Mutasi: <span className="text-emerald-700">{selectedAcc ? selectedAcc.name : 'Semua Akun Kas & Bank'}</span>
          </div>
          {selectedAcc && (
            <button
              type="button"
              onClick={() => setCashFilter('ALL')}
              className="text-xs font-semibold text-emerald-700 hover:underline"
            >
              Tampilkan Semua Akun
            </button>
          )}
        </div>

        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase text-slate-500">
              <th className="py-3 px-4">Rekonsiliasi</th>
              <th className="py-3 px-4">Tanggal &amp; Jurnal</th>
              <th className="py-3 px-4">Akun Kas</th>
              <th className="py-3 px-4">Keterangan</th>
              <th className="py-3 px-4 text-right">Mutasi</th>
              <th className="py-3 px-4 text-right">Running Balance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows
              .slice()
              .reverse()
              .map((r, i) => (
                <tr key={`${r.tx.id}-${r.acc.id}-${i}`} className="hover:bg-slate-50">
                  <td className="py-3 px-4">
                    <input
                      type="checkbox"
                      checked={r.tx.reconciled}
                      onChange={(e) => toggleReconcile(r.tx.id, e.target.checked)}
                      className="w-4 h-4 accent-emerald-600 cursor-pointer"
                    />
                  </td>
                  <td className="py-3 px-4 font-mono whitespace-nowrap">
                    <div className="font-semibold text-slate-900">{r.tx.id}</div>
                    <div className="text-slate-400">{r.tx.date}</div>
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-800 whitespace-nowrap">{r.acc.name}</td>
                  <td className="py-3 px-4 text-slate-600">{r.tx.note}</td>
                  <td
                    className={`py-3 px-4 text-right font-mono font-bold tabular-nums whitespace-nowrap ${
                      r.delta >= 0 ? 'text-emerald-600' : 'text-rose-600'
                    }`}
                  >
                    {r.delta >= 0 ? '+' : ''}
                    {fmt(r.delta)}
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-bold tabular-nums text-slate-900 whitespace-nowrap">
                    {fmt(r.running)}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
