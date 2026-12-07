'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';

export function PrintPreviewModal() {
  const { printModal, setPrintFormat, closePrintModal, entity, fmt, openWaModal } = useErp();

  if (!printModal) return null;
  const doc = entity.salesDocs.find((d) => d.id === printModal.docId) || entity.salesDocs[0];
  if (!doc) return null;

  const rem = Math.max(0, doc.total - doc.paid);
  const isPaid = rem === 0;
  const items = doc.items || [
    { name: 'Paket Barang Dagang', qty: doc.qty || 1, price: Math.round(doc.total / (doc.qty || 1)) },
  ];

  const handleWa = () => {
    closePrintModal();
    openWaModal(
      doc.customer,
      doc.pic,
      doc.phone || '628120000000',
      `Halo Pak/Bu ${doc.pic} (${doc.customer}), berikut rincian ${doc.id} dari ${entity.name} senilai ${fmt(
        doc.total
      )} (Status: ${isPaid ? 'LUNAS' : 'Sisa Tagihan ' + fmt(rem)}). Link QRIS: ${doc.qrisLink}`
    );
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) closePrintModal();
      }}
      className="fixed inset-0 z-50 bg-slate-950/45 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-5 py-3 border-b border-slate-200 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="font-bold text-sm text-slate-900">Cetak &amp; Bagikan Dokumen</span>
            <div className="flex bg-slate-100 p-0.5 rounded-lg text-xs">
              <button
                type="button"
                onClick={() => setPrintFormat('A4')}
                className={
                  printModal.format === 'A4'
                    ? 'px-2.5 py-1 rounded-md font-semibold bg-white text-slate-900 shadow-xs'
                    : 'px-2.5 py-1 rounded-md font-semibold text-slate-600'
                }
              >
                Invoice A4 Resmi
              </button>
              <button
                type="button"
                onClick={() => setPrintFormat('THERMAL')}
                className={
                  printModal.format === 'THERMAL'
                    ? 'px-2.5 py-1 rounded-md font-semibold bg-white text-slate-900 shadow-xs'
                    : 'px-2.5 py-1 rounded-md font-semibold text-slate-600'
                }
              >
                Struk Thermal 58/80mm
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={closePrintModal}
            className="w-7 h-7 rounded-lg hover:bg-slate-100 text-slate-500 text-xs"
          >
            ✕
          </button>
        </div>

        <div className="p-5 overflow-y-auto bg-slate-100/70 flex-1 flex justify-center">
          {printModal.format === 'A4' ? (
            <div className="bg-white w-full max-w-xl p-7 rounded-xl shadow-sm border border-slate-200 text-xs space-y-5">
              <div className="flex justify-between items-start border-b border-slate-200 pb-4">
                <div>
                  <div className="font-bold text-base text-slate-900">{entity.name}</div>
                  <div className="text-slate-500 mt-0.5">{entity.address}</div>
                  <div className="font-mono text-[11px] text-slate-400">NPWP: {entity.npwp}</div>
                </div>
                <div className="text-right">
                  <span
                    className={`px-2 py-0.5 rounded font-bold uppercase text-[10px] ${
                      isPaid
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-amber-50 text-amber-800 border border-amber-200'
                    }`}
                  >
                    {isPaid ? 'LUNAS / PAID' : 'TAGIHAN / UNPAID'}
                  </span>
                  <div className="font-mono font-bold text-sm text-slate-900 mt-1.5">{doc.id}</div>
                  <div className="text-slate-400">Tanggal: {doc.date}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
                <div>
                  <div className="text-[10px] uppercase font-semibold text-slate-400">Kepada Yth:</div>
                  <div className="font-bold text-slate-900 mt-0.5">{doc.customer}</div>
                  <div className="text-slate-600">PIC: {doc.pic}</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] uppercase font-semibold text-slate-400">Skala &amp; Pengiriman:</div>
                  <div className="font-semibold text-slate-800 mt-0.5">Skala {doc.scale}</div>
                  <div className="font-mono text-[11px] text-slate-600">
                    {doc.courier} ({doc.resi})
                  </div>
                </div>
              </div>

              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-300 text-[11px] uppercase text-slate-500">
                    <th className="py-2">Deskripsi Barang</th>
                    <th className="py-2 text-center">Qty</th>
                    <th className="py-2 text-right">Harga Satuan</th>
                    <th className="py-2 text-right">Subtotal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {items.map((it, idx) => (
                    <tr key={idx}>
                      <td className="py-2.5 font-sans font-medium text-slate-900">{it.name}</td>
                      <td className="py-2.5 text-center">{it.qty}</td>
                      <td className="py-2.5 text-right">{fmt(it.price)}</td>
                      <td className="py-2.5 text-right font-bold">{fmt(it.qty * it.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="border-t border-slate-200 pt-3 flex justify-between items-end gap-4">
                <div className="text-[11px] text-slate-500 max-w-[230px]">
                  <b className="text-slate-800 block">Pembayaran QRIS / Transfer:</b>
                  <span className="font-mono break-all text-emerald-700">{doc.qrisLink}</span>
                </div>
                <div className="text-right font-mono space-y-1">
                  <div className="text-slate-500">
                    Total Tagihan: <b className="text-slate-900 text-sm">{fmt(doc.total)}</b>
                  </div>
                  <div className="text-emerald-700">
                    Sudah Dibayar: <b>{fmt(doc.paid)}</b>
                  </div>
                  <div className="text-rose-700 font-bold">Sisa Piutang: {fmt(rem)}</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white w-[300px] p-5 rounded-xl shadow-sm border border-slate-300 font-mono text-[11px] text-slate-900 space-y-3">
              <div className="text-center border-b border-dashed border-slate-400 pb-2.5">
                <div className="font-bold text-sm uppercase">{entity.name}</div>
                <div className="text-[10px] text-slate-500">{entity.address}</div>
                <div className="text-[10px] mt-1">
                  {doc.id} • {doc.date}
                </div>
              </div>
              <div className="space-y-1 text-[10px] border-b border-dashed border-slate-400 pb-2">
                <div>Plg : {doc.customer}</div>
                <div>
                  PIC : {doc.pic} ({doc.scale})
                </div>
                <div>Resi: {doc.resi}</div>
              </div>
              <div className="space-y-1.5 border-b border-dashed border-slate-400 pb-2.5">
                {items.map((it, idx) => (
                  <div key={idx}>
                    <div className="font-bold">{it.name}</div>
                    <div className="flex justify-between text-slate-600">
                      <span>
                        {it.qty} x {fmt(it.price)}
                      </span>
                      <span className="font-bold text-slate-900">{fmt(it.qty * it.price)}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-bold text-xs">
                  <span>TOTAL</span>
                  <span>{fmt(doc.total)}</span>
                </div>
                <div className="flex justify-between text-[10px]">
                  <span>STATUS</span>
                  <span>{isPaid ? 'LUNAS' : 'SISA ' + fmt(rem)}</span>
                </div>
              </div>
              <div className="text-center pt-2 border-t border-dashed border-slate-400 text-[10px] text-slate-500">
                Terima kasih telah berbelanja
                <br />
                Powered by Keuangan.online
              </div>
            </div>
          )}
        </div>

        <div className="px-5 py-3 border-t border-slate-200 bg-white flex justify-between items-center gap-2">
          <button
            type="button"
            onClick={handleWa}
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
          >
            Kirim ke WhatsApp PIC
          </button>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold"
            >
              Cetak / PDF
            </button>
            <button
              type="button"
              onClick={closePrintModal}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
