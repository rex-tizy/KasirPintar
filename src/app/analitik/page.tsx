'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';

export default function AnalitikPage() {
  const { entity, fmt, fmtCompact } = useErp();

  const arInvoices = entity.salesDocs.filter((d) => d.stage === 'INVOICE' && d.total > d.paid);
  const arCurrent = arInvoices.filter((d) => (d.dueDays || 0) <= 0).reduce((s, d) => s + (d.total - d.paid), 0);
  const ar1to30 = arInvoices.filter((d) => d.dueDays > 0 && d.dueDays <= 30).reduce((s, d) => s + (d.total - d.paid), 0);
  const ar31to60 = 4500000;
  const ar61to90 = 2100000;
  const arOver90 = 1200000;

  const apCurrent = entity.suppliers
    .filter((s) => s.agingBucket === 'Belum Jatuh Tempo')
    .reduce((sum, s) => sum + s.activeDebt, 0);
  const ap1to30 = entity.suppliers
    .filter((s) => s.agingBucket === '1–30 Hari')
    .reduce((sum, s) => sum + s.activeDebt, 0);
  const ap31to60 = entity.suppliers
    .filter((s) => s.agingBucket === '31–60 Hari')
    .reduce((sum, s) => sum + s.activeDebt, 0);

  const topProducts = entity.inventory.slice().sort((a, b) => (b.soldQty || 0) - (a.soldQty || 0));

  return (
    <div className="space-y-6">
      <div className="reveal-item">
        <h1 className="font-bold text-xl text-slate-900">Analitik Margin &amp; Umur Piutang/Hutang (Aging)</h1>
        <p className="text-xs text-slate-500">
          Pemantauan jatuh tempo AR/AP serta profitabilitas Eceran vs Grosir per produk.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <div className="saas-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900">Umur Piutang Pelanggan (AR Aging)</h3>
            <span className="text-xs font-mono font-bold text-slate-900">
              {fmt(arCurrent + ar1to30 + ar31to60 + ar61to90 + arOver90)}
            </span>
          </div>
          <div className="grid grid-cols-5 gap-2 text-xs">
            <div className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
              <div className="text-[10px] font-medium text-emerald-700">Belum Tempo</div>
              <div className="font-mono font-bold text-emerald-950 mt-1">{fmtCompact(arCurrent)}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200">
              <div className="text-[10px] font-medium text-amber-700">1–30 Hari</div>
              <div className="font-mono font-bold text-amber-950 mt-1">{fmtCompact(ar1to30)}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-orange-50/70 border border-orange-200">
              <div className="text-[10px] font-medium text-orange-700">31–60 Hari</div>
              <div className="font-mono font-bold text-orange-950 mt-1">{fmtCompact(ar31to60)}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-rose-50/50 border border-rose-200">
              <div className="text-[10px] font-medium text-rose-700">61–90 Hari</div>
              <div className="font-mono font-bold text-rose-950 mt-1">{fmtCompact(ar61to90)}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-rose-100/70 border border-rose-300">
              <div className="text-[10px] font-medium text-rose-800">&gt;90 Hari</div>
              <div className="font-mono font-bold text-rose-950 mt-1">{fmtCompact(arOver90)}</div>
            </div>
          </div>
        </div>

        <div className="saas-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900">Umur Hutang Supplier (AP Aging)</h3>
            <span className="text-xs font-mono font-bold text-rose-700">{fmt(apCurrent + ap1to30 + ap31to60)}</span>
          </div>
          <div className="grid grid-cols-3 gap-2.5 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-medium text-slate-600">Belum Jatuh Tempo</div>
              <div className="font-mono font-bold text-slate-900 mt-1">{fmtCompact(apCurrent)}</div>
            </div>
            <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200">
              <div className="text-[10px] font-medium text-amber-700">1–30 Hari</div>
              <div className="font-mono font-bold text-amber-950 mt-1">{fmtCompact(ap1to30)}</div>
            </div>
            <div className="p-3 rounded-xl bg-rose-50/70 border border-rose-200">
              <div className="text-[10px] font-medium text-rose-700">31–60 Hari</div>
              <div className="font-mono font-bold text-rose-950 mt-1">{fmtCompact(ap31to60)}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="saas-card rounded-2xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200">
          <h3 className="font-bold text-sm text-slate-900">Produk Terlaris &amp; Gross Margin (Eceran vs Grosir)</h3>
        </div>
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase text-slate-500">
              <th className="py-3 px-4">Produk Terlaris</th>
              <th className="py-3 px-4 text-center">Terjual</th>
              <th className="py-3 px-4 text-right">HPP</th>
              <th className="py-3 px-4 text-right">Margin Eceran</th>
              <th className="py-3 px-4 text-right">Margin Grosir</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono">
            {topProducts.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center font-sans text-slate-400">
                  Belum ada data produk.
                </td>
              </tr>
            ) : (
              topProducts.map((p) => {
                const mRetail = p.retailPrice - p.buyPrice;
                const pctRetail = p.retailPrice > 0 ? Math.round((mRetail / p.retailPrice) * 100) : 0;
                const mWhole = p.wholesalePrice - p.buyPrice;
                const pctWhole = p.wholesalePrice > 0 ? Math.round((mWhole / p.wholesalePrice) * 100) : 0;
                return (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-sans">
                      <div className="font-semibold text-slate-900">{p.name}</div>
                      <div className="text-[11px] font-mono text-slate-400">{p.sku}</div>
                    </td>
                    <td className="py-3 px-4 text-center font-bold text-slate-800">
                      {p.soldQty || 0} {p.unit}
                    </td>
                    <td className="py-3 px-4 text-right text-slate-600">{fmt(p.buyPrice)}</td>
                    <td className="py-3 px-4 text-right text-emerald-700 font-bold">
                      +{fmt(mRetail)} ({pctRetail}%)
                    </td>
                    <td className="py-3 px-4 text-right text-slate-800 font-bold">
                      +{fmt(mWhole)} ({pctWhole}%)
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
