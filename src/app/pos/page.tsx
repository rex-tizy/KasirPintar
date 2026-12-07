'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';

export default function PosPage() {
  const {
    entity,
    fmt,
    posCart,
    posPaymentMethod,
    posWarehouse,
    setPosPaymentMethod,
    setPosWarehouse,
    addToPosCart,
    updatePosQty,
    setPosQtyDirect,
    scanBarcodePos,
    checkoutPOS,
  } = useErp();

  const [scanInput, setScanInput] = useState('');
  const warehouses = ['Toko Depan', 'Gudang Utama', 'Gudang Cabang'];

  let subtotal = 0;
  let totalQty = 0;
  const lines = posCart
    .map((c) => {
      const item = entity.inventory.find((i) => i.id === c.skuId);
      if (!item) return null;
      const isWholesale = c.qty >= item.min_wholesale_qty;
      const unitPrice = isWholesale ? item.wholesalePrice : item.retailPrice;
      subtotal += unitPrice * c.qty;
      totalQty += c.qty;
      return { item, qty: c.qty, isWholesale, unitPrice };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  return (
    <div className="space-y-4">
      <div className="reveal-item flex items-center justify-between gap-3">
        <div>
          <h1 className="font-bold text-xl text-slate-900">Kasir Web / POS (Atomic Stock &amp; Auto-Grosir)</h1>
          <p className="text-xs text-slate-500">
            Mendukung <b>stok minus</b> (penjualan tetap berjalan meski stok ≤ 0), input qty langsung, harga grosir
            otomatis, &amp; cetak struk.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="px-2.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-semibold">
            Mode Stok Minus: Aktif
          </span>
          <select
            value={posWarehouse}
            onChange={(e) => setPosWarehouse(e.target.value)}
            className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold"
          >
            {warehouses.map((wh) => (
              <option key={wh} value={wh}>
                Gudang POS: {wh}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* WIDESCREEN 12-COLUMN POS SPLIT (7 COL CATALOG + 5 COL CHECKOUT CART) */}
      <div className="grid grid-cols-12 gap-5 items-start">
        <div className="col-span-7 space-y-4">
          <div className="saas-card p-3.5 rounded-2xl flex items-center gap-2">
            <input
              type="text"
              value={scanInput}
              onChange={(e) => setScanInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  scanBarcodePos(scanInput);
                  setScanInput('');
                }
              }}
              placeholder="Scan Barcode EAN-13 / Ketik SKU lalu Enter..."
              className="flex-1 px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-200 rounded-xl"
            />
            <button
              type="button"
              onClick={() => {
                scanBarcodePos(scanInput);
                setScanInput('');
              }}
              className="pos-instant px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold"
            >
              Scan
            </button>
          </div>

          {entity.inventory.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="text-slate-400">Simulasi Scan Cepat:</span>
              {entity.inventory.map((it) => (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => scanBarcodePos(it.barcode)}
                  className="pos-instant px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 font-mono text-slate-600"
                >
                  {it.barcode}
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-2 gap-3.5">
            {entity.inventory.length === 0 ? (
              <div className="col-span-2 saas-card p-8 rounded-2xl text-center text-xs text-slate-400">
                Belum ada produk persediaan pada entitas ini.
              </div>
            ) : (
              entity.inventory.map((item) => {
                const whStock = item.stocks[posWarehouse] ?? 0;
                const isNegative = whStock < 0;
                const isZeroOrLow = whStock <= 0;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => addToPosCart(item.id)}
                    className={`pos-instant saas-card text-left p-4 rounded-2xl hover:border-emerald-500 transition flex flex-col justify-between space-y-2.5 ${
                      isNegative ? 'border-rose-200 bg-rose-50/20' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 w-full">
                      <span className="font-mono text-[10px] text-slate-400">{item.sku}</span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold ${
                          isNegative
                            ? 'bg-rose-100 text-rose-800 border border-rose-200'
                            : isZeroOrLow
                            ? 'bg-amber-50 text-amber-800 border border-amber-200'
                            : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        Stok: {whStock}
                      </span>
                    </div>
                    <div className="font-bold text-sm text-slate-900 leading-snug">{item.name}</div>
                    <div className="pt-1 border-t border-slate-100 flex items-end justify-between w-full font-mono text-xs">
                      <div>
                        <div className="text-[10px] text-slate-400 font-sans">Eceran</div>
                        <div className="font-bold text-slate-900">{fmt(item.retailPrice)}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] text-emerald-700 font-sans">Grosir ≥{item.min_wholesale_qty}</div>
                        <div className="font-bold text-emerald-700">{fmt(item.wholesalePrice)}</div>
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* RIGHT 5 COLUMNS: POS CART & CHECKOUT */}
        <div className="col-span-5 saas-card rounded-2xl p-5 space-y-4 sticky top-[104px]">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-sm text-slate-900">Keranjang Kasir</h3>
            <span className="text-xs font-mono text-slate-500">{totalQty} unit</span>
          </div>

          <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
            {lines.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-400">
                Keranjang kosong. Klik produk atau scan barcode EAN-13.
              </div>
            ) : (
              lines.map((l) => {
                const whStock = l.item.stocks[posWarehouse] ?? 0;
                const afterSaleStock = whStock - l.qty;
                return (
                  <div
                    key={l.item.id}
                    className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="font-semibold text-slate-900 truncate">{l.item.name}</div>
                      <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                        <span className="font-mono font-bold text-slate-700">{fmt(l.unitPrice)}</span>
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                            l.isWholesale ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {l.isWholesale ? 'HARGA GROSIR' : 'Eceran'}
                        </span>
                        {afterSaleStock < 0 && (
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-50 text-rose-700 border border-rose-200">
                            Sisa: {afterSaleStock}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => updatePosQty(l.item.id, -1)}
                        className="pos-instant w-7 h-7 rounded-lg bg-white border border-slate-200 font-bold text-slate-700 hover:bg-slate-100"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        min="1"
                        step="1"
                        value={l.qty}
                        aria-label={`Jumlah ${l.item.name}`}
                        onChange={(e) => setPosQtyDirect(l.item.id, e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            (e.target as HTMLInputElement).blur();
                          }
                        }}
                        className="qty-input-box pos-instant w-14 h-7 text-center font-mono font-bold text-xs bg-white border border-slate-300 rounded-lg text-slate-900"
                      />
                      <button
                        type="button"
                        onClick={() => updatePosQty(l.item.id, 1)}
                        className="pos-instant w-7 h-7 rounded-lg bg-white border border-slate-200 font-bold text-slate-700 hover:bg-slate-100"
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="pt-3 border-t border-slate-200 space-y-3">
            <div className="flex justify-between items-center text-sm font-bold">
              <span className="text-slate-600">Total Tagihan</span>
              <span className="font-mono text-lg text-slate-900">{fmt(subtotal)}</span>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1.5">Metode Pembayaran</label>
              <div className="grid grid-cols-3 gap-1.5 text-xs">
                {['TUNAI', 'QRIS', 'DEBIT / EDC'].map((pm) => (
                  <button
                    key={pm}
                    type="button"
                    onClick={() => setPosPaymentMethod(pm)}
                    className={`pos-instant py-2 rounded-xl font-semibold border ${
                      posPaymentMethod === pm
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-600 border-slate-200'
                    }`}
                  >
                    {pm}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={checkoutPOS}
              disabled={lines.length === 0}
              className="pos-instant w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-bold shadow-xs"
            >
              Bayar &amp; Cetak Struk ({fmt(subtotal)})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
