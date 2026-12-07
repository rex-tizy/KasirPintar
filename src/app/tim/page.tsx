'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';

export default function TimPage() {
  const { entity, updateTeamRole } = useErp();
  const roles = ['Owner', 'Admin', 'Akuntan', 'Kasir', 'Staff Gudang'];

  return (
    <div className="space-y-6">
      <div className="reveal-item">
        <h1 className="font-bold text-xl text-slate-900">Manajemen Tim &amp; Hak Akses RBAC</h1>
        <p className="text-xs text-slate-500">
          5 Peran Utama (Owner, Admin, Akuntan, Kasir, Staff Gudang) dengan isolasi cabang dan kewajiban 2FA.
        </p>
      </div>

      <div className="saas-card rounded-2xl overflow-hidden">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase text-slate-500">
              <th className="py-3 px-4">Anggota Tim</th>
              <th className="py-3 px-4">Peran RBAC</th>
              <th className="py-3 px-4">Akses Cabang</th>
              <th className="py-3 px-4 text-center">2FA (TOTP)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {entity.team.map((u, idx) => (
              <tr key={u.email}>
                <td className="py-3 px-4">
                  <div className="font-bold text-slate-900">{u.name}</div>
                  <div className="font-mono text-[11px] text-slate-400">{u.email}</div>
                </td>
                <td className="py-3 px-4">
                  <select
                    value={u.role}
                    onChange={(e) => updateTeamRole(idx, e.target.value)}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold"
                  >
                    {roles.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="py-3 px-4 text-slate-600">{u.branch}</td>
                <td className="py-3 px-4 text-center">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                      u.twoFA
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-amber-50 text-amber-800 border border-amber-200'
                    }`}
                  >
                    {u.twoFA ? '✓ Aktif' : 'Belum Aktif'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
