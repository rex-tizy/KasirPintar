'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';
import { HeroCanvas } from '@/components/HeroCanvas';

export default function DashboardPage() {
  const {
    entity,
    branch,
    bgMode,
    fmt,
    fmtCompact,
    getMetrics,
    getAccBalance,
    getFilteredTxs,
    navigate,
    cycleBgMode,
    openTxModal,
    setNewAccountOpen,
    toggleOptionalModule,
    setJrnDetailId,
  } = useErp();

  const m = getMetrics(entity);
  const maxBar = Math.max(...entity.cashflowMonthly.map((x) => Math.max(x.inVal, x.outVal)), 1);
  const recentTxs = getFilteredTxs(entity).slice(-5).reverse();

  return (
    <div className="space-y-5">
      {m.pendingCount > 0 && (
        <div className="reveal-item px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-xs">
            <span className="w-6 h-6 rounded-lg bg-amber-500 text-white font-bold flex items-center justify-center shrink-0">
              !
            </span>
            <span className="text-amber-950">
              <b>{m.pendingCount} Transaksi Menunggu Persetujuan</b> — Nominal melebihi limit otorisasi (
              {fmt(entity.approvalThreshold)}).
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate('/transaksi')}
            className="px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shrink-0"
          >
            Tinjau Approval →
          </button>
        </div>
      )}

      {/* WIDESCREEN 12-COLUMN DESKTOP BENTO GRID */}
      <div className="grid grid-cols-12 gap-5 items-start">
        {/* LEFT 8 COLUMNS: HERO MULTI-KAS + 6-MONTH CASHFLOW CHART */}
        <div className="col-span-8 space-y-5">
          <div className="reveal-item hero-card rounded-2xl p-6">
            <HeroCanvas bgMode={bgMode} />

            <div className="relative z-10 flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                  </span>
                  <span>Likuiditas Multi-Kas Konsolidasi • {entity.name}</span>
                  <span className="text-slate-300">|</span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {branch === 'ALL' ? 'Semua Cabang' : branch}
                  </span>
                </div>
                <div className="text-3xl font-extrabold font-mono tabular-nums tracking-tight text-slate-900">
                  {fmt(m.totalCash)}
                </div>
                <div className="flex items-center gap-5 pt-1 text-xs text-slate-500">
                  <span>
                    Pemasukan: <strong className="font-mono text-emerald-700">{fmt(m.income)}</strong>
                  </span>
                  <span>
                    Pengeluaran: <strong className="font-mono text-slate-800">{fmt(m.expense)}</strong>
                  </span>
                  <span>
                    Laba Bersih: <strong className="font-mono text-emerald-700">{fmt(m.net)}</strong>
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={cycleBgMode}
                  className="h-8 px-3 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 font-mono text-[11px] font-medium"
                >
                  3D: {bgMode}
                </button>
                <button
                  type="button"
                  onClick={() => openTxModal('transfer')}
                  className="h-8 px-3 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold"
                >
                  ⇄ Transfer Kas
                </button>
                <button
                  type="button"
                  onClick={() => setNewAccountOpen(true)}
                  className="h-8 px-3.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold"
                >
                  + Rekening Kas
                </button>
              </div>
            </div>

            {/* 4-Column Multi-Kas Account Mini-Cards */}
            <div className="relative z-10 grid grid-cols-4 gap-3 mt-5 pt-5 border-t border-slate-200/80">
              {m.cashAccounts.map((acc) => {
                const bal = getAccBalance(acc.id, entity);
                return (
                  <div
                    key={acc.id}
                    onClick={() => navigate('/kas-bank')}
                    className="cursor-pointer p-3 rounded-xl bg-white/95 hover:bg-white border border-slate-200/90 transition"
                  >
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span className="font-semibold text-slate-700 truncate">{acc.name}</span>
                      <span className="font-mono text-[10px] text-slate-400">{acc.channel}</span>
                    </div>
                    <div className="text-sm font-bold font-mono tabular-nums text-slate-900 mt-1 truncate">
                      {fmt(bal)}
                    </div>
                    <div className="text-[10px] font-mono text-slate-400 mt-0.5 truncate">
                      {acc.code} • {acc.no}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 6-Month Cash In vs Cash Out Interactive Bar Chart */}
          <div className="reveal-item saas-card rounded-2xl p-5">
            <div className="flex items-center justify-between gap-2 mb-5">
              <div>
                <h3 className="font-bold text-sm text-slate-900">Arus Kas 6 Bulan Terakhir</h3>
                <p className="text-xs text-slate-500">Perbandingan Pemasukan vs Pengeluaran operasional lintas cabang</p>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-600">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-emerald-600" />
                  Pemasukan
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-slate-300" />
                  Pengeluaran
                </span>
              </div>
            </div>

            <div className="grid grid-cols-6 gap-5 h-44 items-end pt-3 border-b border-slate-100">
              {entity.cashflowMonthly.map((item) => {
                const hIn = Math.max(12, Math.round((item.inVal / maxBar) * 136));
                const hOut = Math.max(10, Math.round((item.outVal / maxBar) * 136));
                return (
                  <div key={item.m} className="flex flex-col items-center gap-2">
                    <div className="w-full flex items-end justify-center gap-2 h-36">
                      <div
                        title={`Masuk: ${fmt(item.inVal)}`}
                        className="bar-animate bg-emerald-600 w-5 rounded-t-md"
                        style={{ height: `${hIn}px` }}
                      />
                      <div
                        title={`Keluar: ${fmt(item.outVal)}`}
                        className="bar-animate bg-slate-300 w-5 rounded-t-md"
                        style={{ height: `${hOut}px` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-slate-500">{item.m}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT 4 COLUMNS: AR/AP KPI + FEATURE TOGGLES + ACTIVITY LOGS */}
        <div className="col-span-4 space-y-4">
          <div className="grid grid-cols-2 gap-3.5">
            <div
              onClick={() => navigate('/analitik')}
              className="reveal-item saas-card cursor-pointer rounded-2xl p-4"
            >
              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span>Piutang (AR)</span>
                <span className="font-mono text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded">Aging</span>
              </div>
              <div className="text-base font-extrabold font-mono tabular-nums text-slate-900 mt-2 truncate">
                {fmtCompact(m.ar)}
              </div>
              <div className="text-[11px] text-emerald-700 font-medium mt-1">Detail AR →</div>
            </div>

            <div
              onClick={() => navigate('/supplier')}
              className="reveal-item saas-card cursor-pointer rounded-2xl p-4"
            >
              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span>Hutang (AP)</span>
                <span className="font-mono text-rose-700 bg-rose-50 px-1.5 py-0.5 rounded">Supplier</span>
              </div>
              <div className="text-base font-extrabold font-mono tabular-nums text-slate-900 mt-2 truncate">
                {fmtCompact(m.ap)}
              </div>
              <div className="text-[11px] text-emerald-700 font-medium mt-1">Dashboard AP →</div>
            </div>
          </div>

          {/* Optional Industry Modules Card */}
          <div className="reveal-item saas-card rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-500">Konfigurasi Modul Industri</h3>
              <span className="text-[10px] font-mono text-slate-400">SaaS Add-ons</span>
            </div>

            <div className="space-y-2">
              <label className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                <div>
                  <div className="text-xs font-semibold text-slate-900">Manufaktur (BOM)</div>
                  <div className="text-[11px] text-slate-500">Formula produksi &amp; Work Order</div>
                </div>
                <input
                  type="checkbox"
                  checked={entity.modules.manufaktur}
                  onChange={(e) => toggleOptionalModule('manufaktur', e.target.checked)}
                  className="w-4 h-4 accent-emerald-600"
                />
              </label>

              <label className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                <div>
                  <div className="text-xs font-semibold text-slate-900">Proyek Kontraktor (RAB)</div>
                  <div className="text-[11px] text-slate-500">Anggaran RAB vs realisasi</div>
                </div>
                <input
                  type="checkbox"
                  checked={entity.modules.proyek}
                  onChange={(e) => toggleOptionalModule('proyek', e.target.checked)}
                  className="w-4 h-4 accent-emerald-600"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => navigate('/pos')}
                className="py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold"
              >
                Kasir POS →
              </button>
              <button
                type="button"
                onClick={() => navigate('/persediaan')}
                className="py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
              >
                + Stok Gudang
              </button>
            </div>
          </div>

          {/* Recent Activity Logs Card */}
          <div className="reveal-item saas-card rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-500">Log Aktivitas Terbaru</h3>
              <button
                type="button"
                onClick={() => navigate('/keamanan')}
                className="text-[11px] font-semibold text-emerald-700 hover:underline"
              >
                Semua Log
              </button>
            </div>
            <div className="divide-y divide-slate-100 text-[11px]">
              {entity.auditLogs.slice(0, 3).map((log, i) => (
                <div key={i} className="py-2">
                  <div className="font-medium text-slate-800 truncate">{log.action}</div>
                  <div className="font-mono text-[10px] text-slate-400">
                    {log.user} • {log.time}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FULL-WIDTH RECENT GENERAL LEDGER JOURNAL TABLE */}
      <div className="reveal-item saas-card rounded-2xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-sm text-slate-900">Jurnal Buku Besar Terbaru</h3>
            <p className="text-xs text-slate-500">
              Klik baris transaksi untuk melihat rincian Debit/Kredit, menyetujui approval, atau melakukan Void
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/transaksi')}
            className="text-xs font-semibold text-emerald-700 hover:underline"
          >
            Lihat Semua Jurnal →
          </button>
        </div>

        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase text-slate-500">
              <th className="py-3 px-4">No. Jurnal</th>
              <th className="py-3 px-4">Tanggal</th>
              <th className="py-3 px-4">Keterangan</th>
              <th className="py-3 px-4">Cabang</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Nilai Jurnal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {recentTxs.map((tx) => {
              const amt = tx.entries.reduce((s, e) => s + Number(e.debit || 0), 0);
              const badgeCls =
                tx.status === 'POSTED'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : tx.status === 'PENDING_APPROVAL'
                  ? 'bg-amber-50 text-amber-800 border-amber-200'
                  : 'bg-rose-50 text-rose-700 border-rose-200';
              return (
                <tr key={tx.id} onClick={() => setJrnDetailId(tx.id)} className="cursor-pointer hover:bg-slate-50">
                  <td className="py-3 px-4 font-mono font-semibold text-slate-900 whitespace-nowrap">{tx.id}</td>
                  <td className="py-3 px-4 font-mono text-slate-500 whitespace-nowrap">{tx.date}</td>
                  <td className="py-3 px-4 font-medium text-slate-800">{tx.note}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded bg-slate-100 font-mono text-[11px]">{tx.branch}</span>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className={`px-2 py-0.5 rounded-md border text-[10px] font-semibold ${badgeCls}`}>
                      {tx.status === 'PENDING_APPROVAL' ? 'MENUNGGU APPROVAL' : tx.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-bold tabular-nums text-slate-900 whitespace-nowrap">
                    {fmt(amt)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
