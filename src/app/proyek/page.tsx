'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';

export default function ProyekPage() {
  const { entity, fmt } = useErp();
  const projects = entity.projects;

  return (
    <div className="space-y-6">
      <div className="reveal-item">
        <h1 className="font-bold text-xl text-slate-900">Proyek Kontraktor &amp; Job Costing (RAB vs Realisasi)</h1>
        <p className="text-xs text-slate-500">
          Kendali Rencana Anggaran Biaya (RAB) terhadap biaya aktual dan margin keuntungan proyek.
        </p>
      </div>

      {projects.length === 0 ? (
        <div className="saas-card p-8 rounded-2xl text-center text-xs text-slate-400">Belum ada proyek aktif.</div>
      ) : (
        projects.map((prj) => {
          const totalRab = prj.items.reduce((s, x) => s + x.rab, 0);
          const totalAct = prj.items.reduce((s, x) => s + x.actual, 0);
          const estMargin = prj.contract - totalAct;
          return (
            <div key={prj.id} className="saas-card rounded-2xl p-6 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-emerald-700 font-bold">
                    {prj.id} • {prj.client}
                  </span>
                  <h3 className="font-bold text-base text-slate-900 mt-0.5">{prj.name}</h3>
                </div>
                <div className="text-right font-mono text-xs">
                  <div className="text-slate-400">Nilai Kontrak</div>
                  <div className="text-base font-extrabold text-slate-900">{fmt(prj.contract)}</div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-slate-500">Total RAB</div>
                  <div className="font-mono font-bold text-slate-900 mt-1">{fmt(totalRab)}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-slate-500">Biaya Realisasi</div>
                  <div className="font-mono font-bold text-slate-900 mt-1">{fmt(totalAct)}</div>
                </div>
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                  <div className="text-emerald-700">Estimasi Margin Proyek</div>
                  <div className="font-mono font-bold text-emerald-900 mt-1">{fmt(estMargin)}</div>
                </div>
              </div>

              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase text-slate-500">
                    <th className="py-2.5 px-3">Pos Pekerjaan RAB</th>
                    <th className="py-2.5 px-3 text-right">Anggaran RAB</th>
                    <th className="py-2.5 px-3 text-right">Realisasi</th>
                    <th className="py-2.5 px-3 text-right">Selisih</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {prj.items.map((it, i) => {
                    const diff = it.rab - it.actual;
                    return (
                      <tr key={i}>
                        <td className="py-2.5 px-3 font-sans font-medium text-slate-800">{it.pos}</td>
                        <td className="py-2.5 px-3 text-right">{fmt(it.rab)}</td>
                        <td className="py-2.5 px-3 text-right font-bold">{fmt(it.actual)}</td>
                        <td
                          className={`py-2.5 px-3 text-right font-bold ${
                            diff >= 0 ? 'text-emerald-600' : 'text-rose-600'
                          }`}
                        >
                          {diff >= 0 ? '+' : ''}
                          {fmt(diff)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          );
        })
      )}
    </div>
  );
}
