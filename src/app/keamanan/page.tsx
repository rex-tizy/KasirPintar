'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';

export default function KeamananPage() {
  const { entity, replication, pwaOfflineMode, setPwaOfflineMode, triggerReplicationSync, showToast } = useErp();

  const exportBackupJSON = () => {
    const blob = new Blob([JSON.stringify(entity, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Backup_ERP_${entity.name.replace(/\s+/g, '_')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('File Backup JSON seluruh entitas berhasil diunduh!');
  };

  return (
    <div className="space-y-6">
      <div className="reveal-item flex items-center justify-between gap-3">
        <div>
          <h1 className="font-bold text-xl text-slate-900">Keamanan Enterprise, Multi-Cloud Replica &amp; Audit Trail</h1>
          <p className="text-xs text-slate-500">
            Enkripsi AES-256-GCM, 2FA, replikasi Primary Supabase ↔ Neon.tech Replica, &amp; ekspor backup JSON.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={exportBackupJSON}
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold"
          >
            Unduh Backup JSON
          </button>
          <button
            type="button"
            onClick={triggerReplicationSync}
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
          >
            Sinkronisasi Replica Sekarang
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 text-xs">
        <div className="saas-card p-4 rounded-xl space-y-1">
          <div className="text-slate-500">Otentikasi &amp; Enkripsi</div>
          <div className="font-bold text-slate-900">2FA TOTP + AES-256-GCM</div>
          <div className="text-emerald-700 font-medium">✓ Kredensial pajak &amp; API terenkripsi</div>
        </div>
        <div className="saas-card p-4 rounded-xl space-y-1">
          <div className="text-slate-500">Topologi Multi-Cloud DB</div>
          <div className="font-bold text-slate-900">{replication.primary}</div>
          <div className="font-mono text-[11px] text-emerald-700">
            → {replication.secondary} ({replication.lagMs}ms)
          </div>
        </div>
        <div className="saas-card p-4 rounded-xl space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-slate-500">Mode Kasir Offline (PWA)</span>
            <input
              type="checkbox"
              checked={pwaOfflineMode}
              onChange={(e) => setPwaOfflineMode(e.target.checked)}
              className="w-4 h-4 accent-emerald-600"
            />
          </div>
          <div className={`font-bold ${pwaOfflineMode ? 'text-amber-700' : 'text-emerald-700'}`}>
            {pwaOfflineMode ? 'Antrean Lokal IndexedDB Aktif' : 'Online • Sinkronisasi Real-Time'}
          </div>
        </div>
      </div>

      <div className="saas-card rounded-2xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900">Log Audit Sistem &amp; Aktivitas Pengguna</h3>
          <span className="font-mono text-[11px] text-slate-400">Terakhir sync: {replication.lastSync}</span>
        </div>
        <div className="divide-y divide-slate-100 text-xs">
          {entity.auditLogs.map((l, idx) => (
            <div key={idx} className="py-2.5 flex items-center justify-between gap-2">
              <div>
                <span className="font-bold text-slate-900">{l.user}</span> —{' '}
                <span className="text-slate-600">{l.action}</span>
              </div>
              <div className="font-mono text-[11px] text-slate-400 shrink-0">
                {l.time} • IP {l.ip}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
