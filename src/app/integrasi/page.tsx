'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';

export default function IntegrasiPage() {
  const { entity, fmt, getMetrics, showToast, executeBulkImport, importMarketplaceSettlement } = useErp();
  const [importType, setImportType] = useState<'produk' | 'pelanggan' | 'supplier'>('produk');

  const m = getMetrics(entity);
  const ppnOut = Math.round(m.income * (entity.tax.ppnRate / 100));
  const pphFinal = Math.round(m.income * 0.005);

  const sampleData =
    importType === 'produk'
      ? [
          { col1: 'SKU-NEW-01', col2: 'Gula Pasir Kristal 1kg', col3: '14500', col4: '17500' },
          { col1: 'SKU-NEW-02', col2: 'Teh Tubruk Melati 200gr', col3: '8200', col4: '11000' },
        ]
      : importType === 'pelanggan'
      ? [
          { col1: 'PLG-101', col2: 'Toko Berkah Abadi', col3: 'Bpk. Rudi', col4: '6281299001122' },
          { col1: 'PLG-102', col2: 'CV Sumber Rezeki', col3: 'Ibu Maya', col4: '6281344556677' },
        ]
      : [
          { col1: 'SUP-101', col2: 'PT Sinar Pangan Jaya', col3: 'Hendra', col4: 'Tempo 30 Hari' },
          { col1: 'SUP-102', col2: 'CV Plastik Nusantara', col3: 'Dewi', col4: 'Tempo 14 Hari' },
        ];

  const exportCoretaxCSV = () => {
    const csv =
      'No_Jurnal,Tanggal,Keterangan,Cabang\n' +
      entity.transactions.map((t) => `${t.id},${t.date},"${t.note}",${t.branch}`).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Coretax_${entity.name.replace(/\s+/g, '_')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('CSV Coretax DJP berhasil diunduh!');
  };

  return (
    <div className="space-y-6">
      <div className="reveal-item">
        <h1 className="font-bold text-xl text-slate-900">Integrasi Marketplace, Pajak Coretax &amp; Impor CSV</h1>
        <p className="text-xs text-slate-500">
          Perhitungan otomatis PPN &amp; PPh Final UMKM 0,5%, sinkronisasi Shopee/Tokopedia, &amp; Bulk Impor Master CSV.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <div className="saas-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900">Kalkulator Pajak Indonesia (Coretax Ready)</h3>
            <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-mono text-[10px] font-bold">
              CSV / XML
            </span>
          </div>
          <div className="space-y-2.5 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex justify-between">
              <span className="text-slate-600">PPN Keluaran ({entity.tax.ppnRate}%):</span>
              <b className="font-mono text-slate-900">{fmt(ppnOut)}</b>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex justify-between">
              <span className="text-slate-600">PPh Final UMKM (0,5% Omzet):</span>
              <b className="font-mono text-slate-900">{fmt(pphFinal)}</b>
            </div>
          </div>
          <button
            type="button"
            onClick={exportCoretaxCSV}
            className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold"
          >
            Unduh CSV e-Faktur / Coretax DJP
          </button>
        </div>

        <div className="saas-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900">Impor Penjualan Marketplace</h3>
            <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-[10px] font-semibold">
              Shopee / Tokopedia
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Otomatis memotong biaya admin marketplace &amp; memposting settlement masuk ke rekening Bank.
          </p>
          <button
            type="button"
            onClick={importMarketplaceSettlement}
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
          >
            Simulasikan Impor CSV Settlement Marketplace (+Rp 12.400.000)
          </button>
        </div>
      </div>

      <div className="saas-card rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="font-bold text-sm text-slate-900">Impor Data Master Massal (Bulk CSV)</h3>
            <p className="text-xs text-slate-500">Migrasi cepat katalog produk, pelanggan, atau supplier dari Excel/CSV.</p>
          </div>
          <div className="flex gap-1.5">
            {(['produk', 'pelanggan', 'supplier'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setImportType(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize ${
                  importType === t ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="border border-slate-200 rounded-xl overflow-hidden">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-50 border-b border-slate-200 text-[11px] text-slate-500">
              <tr>
                <th className="py-2 px-3">Kode</th>
                <th className="py-2 px-3">Nama</th>
                <th className="py-2 px-3">Atribut 1</th>
                <th className="py-2 px-3">Atribut 2</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sampleData.map((r) => (
                <tr key={r.col1}>
                  <td className="py-2 px-3 font-bold">{r.col1}</td>
                  <td className="py-2 px-3 font-sans">{r.col2}</td>
                  <td className="py-2 px-3">{r.col3}</td>
                  <td className="py-2 px-3">{r.col4}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => executeBulkImport(importType)}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
          >
            Impor 2 Baris {importType.toUpperCase()} Sekarang
          </button>
        </div>
      </div>
    </div>
  );
}
