'use client';

import React, { useEffect, useState } from 'react';
import { useErp } from '@/context/ErpContext';

export default function PersediaanPage() {
  const {
    entity,
    fmt,
    setHppMethod,
    setNewProductOpen,
    openStockInModal,
    setBarcodeSkuId,
    transferStock,
    submitOpname,
  } = useErp();

  const [tab, setTab] = useState<'katalog' | 'opname' | 'transfer' | 'riwayat'>('katalog');
  const [whFilter, setWhFilter] = useState('ALL');
  const [opWh, setOpWh] = useState('Toko Depan');

  // Transfer state
  const [tsItem, setTsItem] = useState('');
  const [tsFrom, setTsFrom] = useState('Gudang Utama');
  const [tsTo, setTsTo] = useState('Toko Depan');
  const [tsQty, setTsQty] = useState('10');

  // Opname draft state
  const [opDraft, setOpDraft] = useState<
    Record<string, { phys: number; hpp: number; retail: number; whole: number }>
  >({});

  useEffect(() => {
    setTsItem(entity.inventory[0]?.id || '');
  }, [entity.inventory]);

  useEffect(() => {
    const next: Record<string, { phys: number; hpp: number; retail: number; whole: number }> = {};
    entity.inventory.forEach((it) => {
      next[it.id] = {
        phys: it.stocks[opWh] ?? 0,
        hpp: it.buyPrice,
        retail: it.retailPrice,
        whole: it.wholesalePrice,
      };
    });
    setOpDraft(next);
  }, [entity.inventory, opWh, tab]);

  const warehouses = ['ALL', 'Gudang Utama', 'Toko Depan', 'Gudang Cabang'];
  const whList = ['Gudang Utama', 'Toko Depan', 'Gudang Cabang'];

  let opGrandDiff = 0;
  entity.inventory.forEach((it) => {
    const d = opDraft[it.id];
    if (!d) return;
    const sys = it.stocks[opWh] ?? 0;
    opGrandDiff += d.phys * d.hpp - sys * it.buyPrice;
  });

  const handleOpnameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = entity.inventory.map((it) => {
      const d = opDraft[it.id];
      return {
        id: it.id,
        phys: d ? d.phys : it.stocks[opWh] ?? 0,
        newCost: d ? d.hpp : it.buyPrice,
        newRetail: d ? d.retail : it.retailPrice,
        newWhole: d ? d.whole : it.wholesalePrice,
      };
    });
    submitOpname(opWh, payload);
    setTab('katalog');
  };

  const handleTransferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (transferStock(tsItem, tsFrom, tsTo, Number(tsQty) || 1)) {
      setTab('katalog');
    }
  };

  return (
    <div className="space-y-6">
      <div className="reveal-item flex items-center justify-between gap-4">
        <div>
          <h1 className="font-bold text-xl text-slate-900">Persediaan &amp; Multi-Gudang</h1>
          <p className="text-xs text-slate-500">
            Tambah stok masuk beserta PT/Persero &amp; nomor supplier, barang baru, transfer gudang, serta Stok Opname
            &amp; Harga oleh Pemilik/Akuntan.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <select
            value={entity.hppMethod}
            onChange={(e) => setHppMethod(e.target.value as 'Moving Average' | 'FIFO')}
            className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold"
          >
            <option value="Moving Average">HPP: Moving Average</option>
            <option value="FIFO">HPP: FIFO</option>
          </select>
          <button
            type="button"
            onClick={() => setNewProductOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-semibold"
          >
            + Tambah Barang Baru
          </button>
          <button
            type="button"
            onClick={() => openStockInModal()}
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs"
          >
            + Tambah Stok Masuk
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="flex bg-slate-200/70 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setTab('katalog')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
              tab === 'katalog' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Katalog &amp; Multi-Gudang
          </button>
          <button
            type="button"
            onClick={() => setTab('opname')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
              tab === 'opname' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Stok Opname &amp; Harga (Pemilik/Akuntan)
          </button>
          <button
            type="button"
            onClick={() => setTab('transfer')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
              tab === 'transfer' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Transfer Antar Gudang
          </button>
          <button
            type="button"
            onClick={() => setTab('riwayat')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
              tab === 'riwayat' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Kartu Stok &amp; Penerimaan ({entity.stockMovements.length})
          </button>
        </div>

        {tab === 'katalog' ? (
          <div className="flex gap-1.5">
            {warehouses.map((wh) => (
              <button
                key={wh}
                type="button"
                onClick={() => setWhFilter(wh)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  whFilter === wh ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600'
                }`}
              >
                {wh === 'ALL' ? 'Semua Gudang' : wh}
              </button>
            ))}
          </div>
        ) : tab === 'opname' ? (
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold">
              Akses: Pemilik / Akuntan — Edit Kuantitas &amp; Harga Aktif
            </span>
            <select
              value={opWh}
              onChange={(e) => setOpWh(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold"
            >
              {whList.map((wh) => (
                <option key={wh} value={wh}>
                  Lokasi: {wh}
                </option>
              ))}
            </select>
          </div>
        ) : null}
      </div>

      {tab === 'katalog' && (
        <div className="saas-card rounded-2xl overflow-hidden">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase text-slate-500">
                <th className="py-3 px-4">SKU, Barcode &amp; Produk</th>
                <th className="py-3 px-4 text-right">HPP</th>
                <th className="py-3 px-4 text-right">Eceran / Grosir</th>
                <th className="py-3 px-4">Stok Multi-Gudang</th>
                <th className="py-3 px-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {entity.inventory.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-400">
                    Belum ada produk persediaan. Klik &quot;+ Tambah Barang Baru&quot; untuk memulai.
                  </td>
                </tr>
              ) : (
                entity.inventory.map((it) => {
                  const totalStock =
                    whFilter === 'ALL'
                      ? Object.values(it.stocks).reduce((a, b) => a + b, 0)
                      : it.stocks[whFilter] ?? 0;
                  const isLow = totalStock <= it.minStock || Object.values(it.stocks).some((v) => v < 0);
                  return (
                    <tr key={it.id} className="hover:bg-slate-50">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900">{it.name}</span>
                          {isLow && (
                            <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-semibold">
                              Stok Menipis / Minus
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                          {it.sku} • EAN-13: {it.barcode}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-slate-600 whitespace-nowrap">
                        {fmt(it.buyPrice)}
                      </td>
                      <td className="py-3 px-4 text-right font-mono whitespace-nowrap">
                        <div className="font-bold text-slate-900">{fmt(it.retailPrice)}</div>
                        <div className="text-[11px] text-emerald-700">
                          Grosir: {fmt(it.wholesalePrice)} (≥{it.min_wholesale_qty})
                        </div>
                      </td>
                      <td className="py-3 px-4 font-mono text-[11px]">
                        <div className="flex flex-wrap gap-1.5">
                          {Object.entries(it.stocks).map(([wh, q]) => (
                            <span
                              key={wh}
                              className={`px-2 py-0.5 rounded border ${
                                q < 0
                                  ? 'bg-rose-50 text-rose-700 border-rose-200 font-bold'
                                  : 'bg-slate-50 text-slate-700 border-slate-200'
                              }`}
                            >
                              {wh}: <b>{q}</b>
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openStockInModal(it.id)}
                            className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold"
                          >
                            + Stok
                          </button>
                          <button
                            type="button"
                            onClick={() => setBarcodeSkuId(it.id)}
                            className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-[11px] font-semibold text-slate-700"
                          >
                            Barcode
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'opname' && (
        <form onSubmit={handleOpnameSubmit} className="saas-card rounded-2xl p-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-bold text-sm text-slate-900">Stok Opname &amp; Penyesuaian Harga (Lokasi: {opWh})</h3>
              <p className="text-xs text-slate-500">
                Sesuaikan <b>Stok Fisik</b> maupun <b>Harga HPP, Eceran, &amp; Grosir</b> langsung oleh Pemilik/Akuntan.
                Harga baru otomatis sinkron ke Kasir POS &amp; Penjualan.
              </p>
            </div>
            <div className="text-right font-mono text-xs shrink-0">
              <div className="text-[11px] font-sans text-slate-400">Total Selisih Nilai &amp; Revaluasi</div>
              <div
                className={`text-sm font-extrabold ${
                  opGrandDiff === 0 ? 'text-slate-700' : opGrandDiff > 0 ? 'text-emerald-700' : 'text-rose-600'
                }`}
              >
                {opGrandDiff >= 0 ? '+' : ''}
                {fmt(opGrandDiff)}
              </div>
            </div>
          </div>

          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase text-slate-500">
                  <th className="py-2.5 px-3">Produk</th>
                  <th className="py-2.5 px-2 text-center">Sistem</th>
                  <th className="py-2.5 px-2 text-center">Stok Fisik</th>
                  <th className="py-2.5 px-2 text-right">HPP Opname (IDR)</th>
                  <th className="py-2.5 px-2 text-right">Harga Eceran</th>
                  <th className="py-2.5 px-2 text-right">Harga Grosir</th>
                  <th className="py-2.5 px-3 text-right">Selisih Nilai</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {entity.inventory.map((it) => {
                  const sys = it.stocks[opWh] ?? 0;
                  const d = opDraft[it.id] || {
                    phys: sys,
                    hpp: it.buyPrice,
                    retail: it.retailPrice,
                    whole: it.wholesalePrice,
                  };
                  const diffVal = d.phys * d.hpp - sys * it.buyPrice;
                  const diffQty = d.phys - sys;
                  return (
                    <tr key={it.id} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-3">
                        <div className="font-semibold text-slate-900">{it.name}</div>
                        <div className="text-[10px] font-mono text-slate-400">
                          {it.sku} • HPP Lama: {fmt(it.buyPrice)}
                        </div>
                      </td>
                      <td className={`py-2.5 px-2 text-center font-mono font-bold ${sys < 0 ? 'text-rose-600' : 'text-slate-700'}`}>
                        {sys}
                      </td>
                      <td className="py-2.5 px-2 text-center">
                        <input
                          type="number"
                          value={d.phys}
                          onChange={(e) =>
                            setOpDraft((prev) => ({
                              ...prev,
                              [it.id]: { ...d, phys: Number(e.target.value) || 0 },
                            }))
                          }
                          className="w-20 text-center px-2 py-1 font-mono font-bold bg-slate-50 border border-slate-300 rounded-lg"
                        />
                      </td>
                      <td className="py-2.5 px-2 text-right">
                        <input
                          type="number"
                          min="0"
                          value={d.hpp}
                          onChange={(e) =>
                            setOpDraft((prev) => ({
                              ...prev,
                              [it.id]: { ...d, hpp: Math.max(0, Number(e.target.value) || 0) },
                            }))
                          }
                          className="w-28 text-right px-2 py-1 font-mono font-bold bg-emerald-50/40 border border-emerald-300 rounded-lg text-slate-900"
                        />
                      </td>
                      <td className="py-2.5 px-2 text-right">
                        <input
                          type="number"
                          min="0"
                          value={d.retail}
                          onChange={(e) =>
                            setOpDraft((prev) => ({
                              ...prev,
                              [it.id]: { ...d, retail: Math.max(0, Number(e.target.value) || 0) },
                            }))
                          }
                          className="w-28 text-right px-2 py-1 font-mono font-semibold bg-slate-50 border border-slate-200 rounded-lg text-slate-900"
                        />
                      </td>
                      <td className="py-2.5 px-2 text-right">
                        <input
                          type="number"
                          min="0"
                          value={d.whole}
                          onChange={(e) =>
                            setOpDraft((prev) => ({
                              ...prev,
                              [it.id]: { ...d, whole: Math.max(0, Number(e.target.value) || 0) },
                            }))
                          }
                          className="w-28 text-right px-2 py-1 font-mono font-semibold bg-slate-50 border border-slate-200 rounded-lg text-emerald-700"
                        />
                      </td>
                      <td
                        className={`py-2.5 px-3 text-right font-mono font-bold whitespace-nowrap ${
                          diffVal === 0 ? 'text-slate-400' : diffVal > 0 ? 'text-emerald-600' : 'text-rose-600'
                        }`}
                      >
                        {diffVal >= 0 ? '+' : ''}
                        {fmt(diffVal)} ({diffQty >= 0 ? '+' : ''}
                        {diffQty})
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-[11px] text-slate-600">
            {opGrandDiff === 0 ? (
              'Tidak ada selisih nilai persediaan. Jika harga Eceran/Grosir diubah, master harga langsung diperbarui tanpa jurnal nilai.'
            ) : opGrandDiff > 0 ? (
              <>
                <b className="text-emerald-800">Pratinjau Jurnal Penyesuaian Opname ({opWh}):</b> (D) 1-1301 Persediaan
                Barang {fmt(opGrandDiff)} | (K) 4-1001 Pendapatan / Selisih Opname {fmt(opGrandDiff)}
              </>
            ) : (
              <>
                <b className="text-rose-800">Pratinjau Jurnal Penyesuaian Opname ({opWh}):</b> (D) 5-2001 Beban Selisih
                Opname {fmt(Math.abs(opGrandDiff))} | (K) 1-1301 Persediaan Barang {fmt(Math.abs(opGrandDiff))}
              </>
            )}
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs"
            >
              Posting Stok Opname &amp; Update Harga
            </button>
          </div>
        </form>
      )}

      {tab === 'transfer' && (
        <form onSubmit={handleTransferSubmit} className="saas-card rounded-2xl p-6 max-w-xl space-y-4">
          <div>
            <h3 className="font-bold text-sm text-slate-900">Transfer Stok Antar Gudang</h3>
            <p className="text-xs text-slate-500">
              Mutasi stok real-time antar lokasi Gudang Utama, Toko Depan, dan Gudang Cabang.
            </p>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Pilih Produk / SKU</label>
            <select
              value={tsItem}
              onChange={(e) => setTsItem(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
            >
              {entity.inventory.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.sku} — {i.name}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Dari Gudang</label>
              <select
                value={tsFrom}
                onChange={(e) => setTsFrom(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
              >
                <option value="Gudang Utama">Gudang Utama</option>
                <option value="Toko Depan">Toko Depan</option>
                <option value="Gudang Cabang">Gudang Cabang</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Ke Gudang</label>
              <select
                value={tsTo}
                onChange={(e) => setTsTo(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
              >
                <option value="Toko Depan">Toko Depan</option>
                <option value="Gudang Utama">Gudang Utama</option>
                <option value="Gudang Cabang">Gudang Cabang</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Kuantitas</label>
              <input
                type="number"
                min="1"
                required
                value={tsQty}
                onChange={(e) => setTsQty(e.target.value)}
                className="w-full px-3 py-2 text-xs font-mono font-bold bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
            >
              Eksekusi Transfer Gudang
            </button>
          </div>
        </form>
      )}

      {tab === 'riwayat' && (
        <div className="saas-card rounded-2xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-2">
            <div>
              <h3 className="font-bold text-sm text-slate-900">Kartu Stok &amp; Riwayat Penerimaan Supplier</h3>
              <p className="text-xs text-slate-500">
                Jejak lengkap PT/Persero Supplier, nomor kode &amp; WA pemasok, Surat Jalan/Faktur, gudang, serta nilai HPP.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openStockInModal()}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
            >
              + Catat Penerimaan Baru
            </button>
          </div>
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase text-slate-500">
                <th className="py-3 px-4">Waktu &amp; No. SJ / Ref</th>
                <th className="py-3 px-4">Produk / SKU</th>
                <th className="py-3 px-4">PT / Persero Supplier &amp; Nomor</th>
                <th className="py-3 px-4">Gudang</th>
                <th className="py-3 px-4 text-center">Qty</th>
                <th className="py-3 px-4 text-right">Harga / Unit</th>
                <th className="py-3 px-4 text-right">Total Nilai</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {entity.stockMovements.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400">
                    Belum ada riwayat mutasi stok.
                  </td>
                </tr>
              ) : (
                entity.stockMovements.map((mv, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-mono whitespace-nowrap">
                      <div className="font-semibold text-slate-900">{mv.ref || '-'}</div>
                      <div className="text-[11px] text-slate-400">{mv.time}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-900">{mv.name}</div>
                      <div className="text-[11px] font-mono text-slate-400">
                        {mv.sku} {mv.batch && mv.batch !== '-' ? `• Batch: ${mv.batch}` : ''}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-800">{mv.supplierName || '-'}</div>
                      <div className="text-[11px] font-mono text-slate-500">
                        {mv.supplierCode && mv.supplierCode !== '-' ? `Kode: ${mv.supplierCode}` : ''}
                        {mv.supplierPhone && mv.supplierPhone !== '-' ? ` • WA/Telp: +${mv.supplierPhone}` : ''}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-slate-700 whitespace-nowrap">{mv.wh}</td>
                    <td
                      className={`py-3 px-4 text-center font-mono font-bold whitespace-nowrap ${
                        mv.qty >= 0 ? 'text-emerald-700' : 'text-rose-600'
                      }`}
                    >
                      {mv.qty >= 0 ? '+' : ''}
                      {mv.qty}
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-slate-600 whitespace-nowrap">
                      {fmt(mv.unitCost || 0)}
                    </td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-slate-900 whitespace-nowrap">
                      {fmt(mv.totalVal || 0)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
