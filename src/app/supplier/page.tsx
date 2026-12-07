'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';

export default function SupplierPage() {
  const { entity, fmt, openStockInModal, navigate, openWaModal } = useErp();
  const [category, setCategory] = useState('ALL');

  const totalAP = entity.suppliers.reduce((s, x) => s + x.activeDebt, 0);
  const overdueAP = entity.suppliers.reduce((s, x) => s + x.overdueDebt, 0);
  const cats = ['ALL', 'Bahan Baku', 'Barang Jadi', 'Kemasan', 'Ekspedisi'];
  const list = entity.suppliers.filter((s) => category === 'ALL' || s.category === category);

  return (
    <div className="space-y-6">
      <div className="reveal-item flex items-center justify-between gap-3">
        <div>
          <h1 className="font-bold text-xl text-slate-900">Dashboard Supplier &amp; Pemasok</h1>
          <p className="text-xs text-slate-500">
            Kontrol hutang aktif, jatuh tempo (overdue), kontak WhatsApp PIC, dan komparasi harga beli.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => openStockInModal()}
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
          >
            + Terima Barang Supplier
          </button>
          <button
            type="button"
            onClick={() => navigate('/pembelian')}
            className="px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold"
          >
            Kelola Purchase Order →
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="reveal-item saas-card p-4 rounded-xl">
          <div className="text-xs text-slate-500">Total Hutang Aktif (AP)</div>
          <div className="text-xl font-extrabold font-mono tabular-nums text-slate-900 mt-1.5">{fmt(totalAP)}</div>
        </div>
        <div className="reveal-item saas-card p-4 rounded-xl border-rose-200 bg-rose-50/40">
          <div className="text-xs font-medium text-rose-700">Hutang Jatuh Tempo (Overdue)</div>
          <div className="text-xl font-extrabold font-mono tabular-nums text-rose-900 mt-1.5">{fmt(overdueAP)}</div>
        </div>
        <div className="reveal-item saas-card p-4 rounded-xl">
          <div className="text-xs text-slate-500">Mitra Supplier Aktif</div>
          <div className="text-xl font-extrabold text-slate-900 mt-1.5">{entity.suppliers.length} Pemasok</div>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
              category === c ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {c === 'ALL' ? 'Semua Kategori' : c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {list.length === 0 ? (
          <div className="col-span-2 saas-card p-8 rounded-2xl text-center text-xs text-slate-400">
            Tidak ada supplier pada kategori ini.
          </div>
        ) : (
          list.map((sup, idx) => (
            <div key={sup.id} className="saas-card rounded-2xl p-5 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                      {sup.code || 'SUP-' + String(idx + 1).padStart(3, '0')}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[11px] font-medium">
                      {sup.category}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-slate-500">★ {sup.rating}</span>
                </div>
                <h3 className="font-bold text-sm text-slate-900">{sup.name}</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  PIC: <b>{sup.pic}</b> (+{sup.phone}) • {sup.terms}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
                <div>
                  <div className="text-[11px] text-slate-400">Hutang Aktif</div>
                  <div className="font-mono font-bold text-slate-900 mt-0.5">{fmt(sup.activeDebt)}</div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">Jatuh Tempo (Overdue)</div>
                  <div className={`font-mono font-bold mt-0.5 ${sup.overdueDebt > 0 ? 'text-rose-600' : 'text-slate-400'}`}>
                    {fmt(sup.overdueDebt)}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => openStockInModal(undefined, sup.id)}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold"
                >
                  + Terima Barang
                </button>
                <button
                  type="button"
                  onClick={() => openWaModal(sup.name, sup.pic, sup.phone)}
                  className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                >
                  Chat WA PIC
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {entity.suppliers.length > 0 && (
        <div className="saas-card rounded-2xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200">
            <h3 className="font-bold text-sm text-slate-900">Komparasi Harga Beli Antar Supplier</h3>
          </div>
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase text-slate-500">
                <th className="py-3 px-4">Kode</th>
                <th className="py-3 px-4">Nama PT / Persero Pemasok</th>
                <th className="py-3 px-4">Kategori Pasokan</th>
                <th className="py-3 px-4">Termin Pembayaran</th>
                <th className="py-3 px-4 text-right">Harga Satuan Referensi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {entity.suppliers.map((s, idx) => (
                <tr key={s.id}>
                  <td className="py-3 px-4 font-mono text-slate-500">
                    {s.code || 'SUP-' + String(idx + 1).padStart(3, '0')}
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-900">{s.name}</td>
                  <td className="py-3 px-4 text-slate-600">{s.category}</td>
                  <td className="py-3 px-4 text-slate-600">{s.terms}</td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-emerald-700">
                    {fmt(s.unitPrice || 50000)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
