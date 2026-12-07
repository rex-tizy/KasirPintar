'use client';

import React, { useEffect, useState } from 'react';
import { useErp } from '@/context/ErpContext';

export function WhatsAppModal() {
  const { waModal, closeWaModal, entity, addAuditLog, showToast } = useErp();
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (waModal) {
      setMsg(
        waModal.customText ||
          `Halo Pak/Bu ${waModal.pic} dari ${waModal.partyName}, kami dari ${entity.name} ingin mengonfirmasi jadwal pengiriman PO & ketersediaan stok minggu ini. Terima kasih.`
      );
    }
  }, [waModal, entity.name]);

  if (!waModal) return null;

  const handleSend = () => {
    closeWaModal();
    addAuditLog('Mengirim pesan WhatsApp ke PIC');
    showToast('Pesan WhatsApp terkirim ke PIC!');
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) closeWaModal();
      }}
      className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between bg-emerald-600 text-white">
          <div>
            <h3 className="font-bold text-sm">Kirim Pesan WhatsApp PIC</h3>
            <p className="text-[11px] text-emerald-100">
              {waModal.partyName} • PIC: {waModal.pic} (+{waModal.phone})
            </p>
          </div>
          <button
            type="button"
            onClick={closeWaModal}
            className="w-7 h-7 rounded-lg hover:bg-emerald-700 text-white text-xs"
          >
            ✕
          </button>
        </div>
        <div className="p-5 space-y-3 text-xs">
          <textarea
            rows={4}
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={closeWaModal}
              className="px-3.5 py-2 rounded-xl border border-slate-200 font-semibold text-slate-600"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleSend}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
            >
              Kirim WhatsApp Sekarang
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
