'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';

export default function AkunPage() {
  const { entity, fmt, getAccBalance } = useErp();
  const [coaCategory, setCoaCategory] = useState('ALL');

  const cats = ['ALL', 'Aset', 'Kewajiban', 'Modal', 'Pendapatan', 'Beban'];
  const list = entity.accounts.filter((a) => coaCategory === 'ALL' || a.cat === coaCategory);

  return (
    <div className="space-y-6">
      <div className="reveal-item flex items-center justify-between gap-3">
        <div>
          <h1 className="font-bold text-xl text-slate-900">Daftar Akun (Chart of Accounts — COA)</h1>
          <p className="text-xs text-slate-500">Kode akun standar PSAK Indonesia &amp; saldo real-time Buku Besar.</p>
        </div>
        <div className="flex gap-1.5">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCoaCategory(c)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                coaCategory === c ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600'
              }`}
            >
              {c === 'ALL' ? 'Semua' : c}
            </button>
          ))}
        </div>
      </div>

      <div className="saas-card rounded-2xl overflow-hidden">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase text-slate-500">
              <th className="py-3 px-4">Kode Akun</th>
              <th className="py-3 px-4">Nama Akun</th>
              <th className="py-3 px-4">Kategori</th>
              <th className="py-3 px-4">Saldo Normal</th>
              <th className="py-3 px-4 text-right">Saldo Buku Besar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {list.map((acc) => (
              <tr key={acc.id} className="hover:bg-slate-50">
                <td className="py-3 px-4 font-mono font-bold text-slate-900">{acc.code}</td>
                <td className="py-3 px-4 font-semibold text-slate-800">{acc.name}</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded bg-slate-100 text-[11px] font-medium">{acc.cat}</span>
                </td>
                <td className="py-3 px-4 font-mono text-slate-500">{acc.normal}</td>
                <td className="py-3 px-4 text-right font-mono font-bold tabular-nums text-slate-900">
                  {fmt(getAccBalance(acc.id, entity))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
