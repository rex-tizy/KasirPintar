'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';

export default function AsetTetapPage() {
  const { entity, fmt, depDoneThisMonth, runMonthlyDepreciation, disposeAsset } = useErp();
  const [selectedDisposalId, setSelectedDisposalId] = useState('');
  const [salePrice, setSalePrice] = useState('');

  const totalAcq = entity.assets.reduce((s, a) => s + a.acqCost, 0);
  const totalAccum = entity.assets.reduce((s, a) => s + a.accumDep, 0);
  const totalBook = totalAcq - totalAccum;

  const selectedAsset = entity.assets.find((x) => x.id === selectedDisposalId);
  const selectedNbv = selectedAsset ? Math.max(0, selectedAsset.acqCost - selectedAsset.accumDep) : 0;

  const openDisposal = (id: string, nbv: number) => {
    setSelectedDisposalId(id);
    setSalePrice(String(nbv + 5000000));
  };

  const handleDisposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAsset) return;
    disposeAsset(selectedAsset.id, Number(salePrice) || 0);
    setSelectedDisposalId('');
  };

  return (
    <div className="space-y-6">
      <div className="reveal-item flex items-center justify-between gap-3">
        <div>
          <h1 className="font-bold text-xl text-slate-900">Aset Tetap, Penyusutan &amp; Pelepasan (Disposal)</h1>
          <p className="text-xs text-slate-500">
            Penyusutan otomatis Straight-Line / Declining Balance serta perhitungan Laba/Rugi penjualan aset.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold">
            <option>Metode: Straight-Line (Garis Lurus)</option>
            <option>Metode: Declining Balance (Saldo Menurun)</option>
          </select>
          <button
            type="button"
            onClick={runMonthlyDepreciation}
            disabled={depDoneThisMonth || entity.assets.length === 0}
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-semibold"
          >
            {depDoneThisMonth ? '✓ Penyusutan Bulan Ini Selesai' : 'Jalankan Penyusutan Bulanan'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="saas-card p-4 rounded-xl">
          <div className="text-xs text-slate-500">Harga Perolehan Aset</div>
          <div className="text-lg font-extrabold font-mono text-slate-900 mt-1">{fmt(totalAcq)}</div>
        </div>
        <div className="saas-card p-4 rounded-xl">
          <div className="text-xs text-slate-500">Akumulasi Penyusutan</div>
          <div className="text-lg font-extrabold font-mono text-rose-600 mt-1">-{fmt(totalAccum)}</div>
        </div>
        <div className="saas-card p-4 rounded-xl">
          <div className="text-xs text-slate-500">Nilai Buku Bersih (Net Book Value)</div>
          <div className="text-lg font-extrabold font-mono text-emerald-700 mt-1">{fmt(totalBook)}</div>
        </div>
      </div>

      <div className="saas-card rounded-2xl overflow-hidden">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase text-slate-500">
              <th className="py-3 px-4">Kode &amp; Nama Aset</th>
              <th className="py-3 px-4 text-right">Harga Perolehan</th>
              <th className="py-3 px-4 text-right">Penyusutan / Bln</th>
              <th className="py-3 px-4 text-right">Nilai Buku</th>
              <th className="py-3 px-4 text-center">Disposal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono">
            {entity.assets.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center font-sans text-slate-400">
                  Belum ada aset tetap terdaftar.
                </td>
              </tr>
            ) : (
              entity.assets.map((a) => {
                const monthly = Math.round(a.acqCost / a.months);
                const nbv = Math.max(0, a.acqCost - a.accumDep);
                return (
                  <tr key={a.id}>
                    <td className="py-3 px-4 font-sans">
                      <div className="font-bold text-slate-900">{a.name}</div>
                      <div className="text-[11px] font-mono text-slate-400">
                        {a.id} • {a.cat} ({a.months} bln)
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right">{fmt(a.acqCost)}</td>
                    <td className="py-3 px-4 text-right text-slate-600">{fmt(monthly)}</td>
                    <td className="py-3 px-4 text-right font-bold text-emerald-700">{fmt(nbv)}</td>
                    <td className="py-3 px-4 text-center font-sans">
                      <button
                        type="button"
                        onClick={() => openDisposal(a.id, nbv)}
                        className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-[11px] font-semibold text-slate-700"
                      >
                        Jual / Disposal
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {selectedAsset && (
        <form onSubmit={handleDisposeSubmit} className="saas-card rounded-2xl p-5 border-amber-300 bg-amber-50/40 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900">Pelepasan / Penjualan Aset: {selectedAsset.name}</h3>
            <button
              type="button"
              onClick={() => setSelectedDisposalId('')}
              className="text-xs text-slate-500"
            >
              ✕ Batal
            </button>
          </div>
          <p className="text-xs text-slate-600">
            Nilai Buku Bersih (NBV) saat ini: <b className="font-mono text-slate-900">{fmt(selectedNbv)}</b>. Masukkan
            harga jual pelepasan untuk menghitung Laba/Rugi Disposal.
          </p>
          <div className="flex items-center gap-3">
            <input
              type="number"
              min="0"
              required
              value={salePrice}
              onChange={(e) => setSalePrice(e.target.value)}
              className="w-60 px-3 py-2 text-xs font-mono font-bold bg-white border border-slate-200 rounded-xl"
            />
            <button type="submit" className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold">
              Posting Jurnal Pelepasan Aset
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
