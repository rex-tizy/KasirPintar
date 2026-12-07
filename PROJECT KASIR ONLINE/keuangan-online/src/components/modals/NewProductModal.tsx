'use client';

import React, { useEffect, useState } from 'react';
import { useErp } from '@/context/ErpContext';

export function NewProductModal() {
  const { newProductOpen, setNewProductOpen, entity, createNewProduct } = useErp();

  const [name, setName] = useState('');
  const [unit, setUnit] = useState('Pcs');
  const [sku, setSku] = useState('');
  const [barcode, setBarcode] = useState('');
  const [buyPrice, setBuyPrice] = useState('12000');
  const [retailPrice, setRetailPrice] = useState('16000');
  const [wholesalePrice, setWholesalePrice] = useState('14500');
  const [minW, setMinW] = useState('10');
  const [stUtama, setStUtama] = useState('50');
  const [stToko, setStToko] = useState('15');
  const [stCabang, setStCabang] = useState('25');

  useEffect(() => {
    if (newProductOpen) {
      setName('');
      setUnit('Pcs');
      setSku(`SKU-PRD-${String(entity.inventory.length + 1).padStart(2, '0')}`);
      setBarcode('899' + Math.floor(100000000 + Math.random() * 899999999));
    }
  }, [newProductOpen, entity.inventory.length]);

  if (!newProductOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createNewProduct({
      name: name.trim(),
      unit: unit.trim() || 'Pcs',
      sku: sku.trim(),
      barcode: barcode.trim(),
      buyPrice: Number(buyPrice) || 0,
      retailPrice: Number(retailPrice) || 0,
      wholesalePrice: Number(wholesalePrice) || 0,
      minW: Math.max(1, Number(minW) || 10),
      stUtama: Number(stUtama) || 0,
      stToko: Number(stToko) || 0,
      stCabang: Number(stCabang) || 0,
    });
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) setNewProductOpen(false);
      }}
      className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-sm text-slate-900">Tambah Barang / SKU Baru</h3>
            <p className="text-[11px] text-slate-500">
              Daftarkan produk baru, barcode EAN-13, harga Eceran/Grosir, &amp; stok awal gudang
            </p>
          </div>
          <button
            type="button"
            onClick={() => setNewProductOpen(false)}
            className="w-7 h-7 rounded-lg hover:bg-slate-100 text-slate-500 text-xs"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-3.5 text-xs">
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <label className="block font-medium text-slate-600 mb-1">Nama Barang / Produk</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Teh Melati Celup Box 25s"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block font-medium text-slate-600 mb-1">Satuan</label>
              <input
                type="text"
                required
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder="Pcs / Box / Sak"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block font-medium text-slate-600 mb-1">Kode SKU</label>
              <input
                type="text"
                required
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                className="w-full px-3 py-2 font-mono bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div className="col-span-2">
              <label className="block font-medium text-slate-600 mb-1">Barcode EAN-13</label>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  required
                  value={barcode}
                  onChange={(e) => setBarcode(e.target.value)}
                  className="flex-1 px-3 py-2 font-mono bg-slate-50 border border-slate-200 rounded-xl"
                />
                <button
                  type="button"
                  onClick={() => setBarcode('899' + Math.floor(100000000 + Math.random() * 899999999))}
                  className="px-2.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 font-semibold text-slate-700"
                >
                  Acak EAN
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2.5">
            <div>
              <label className="block font-medium text-slate-600 mb-1">HPP (IDR)</label>
              <input
                type="number"
                min="0"
                required
                value={buyPrice}
                onChange={(e) => setBuyPrice(e.target.value)}
                className="w-full px-2.5 py-2 font-mono font-bold bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block font-medium text-slate-600 mb-1">Harga Eceran</label>
              <input
                type="number"
                min="0"
                required
                value={retailPrice}
                onChange={(e) => setRetailPrice(e.target.value)}
                className="w-full px-2.5 py-2 font-mono font-bold bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block font-medium text-slate-600 mb-1">Harga Grosir</label>
              <input
                type="number"
                min="0"
                required
                value={wholesalePrice}
                onChange={(e) => setWholesalePrice(e.target.value)}
                className="w-full px-2.5 py-2 font-mono font-bold bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block font-medium text-slate-600 mb-1">Min. Grosir</label>
              <input
                type="number"
                min="1"
                required
                value={minW}
                onChange={(e) => setMinW(e.target.value)}
                className="w-full px-2.5 py-2 font-mono font-bold bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="font-semibold text-slate-700">Stok Awal per Gudang</div>
            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">Gudang Utama</label>
                <input
                  type="number"
                  required
                  value={stUtama}
                  onChange={(e) => setStUtama(e.target.value)}
                  className="w-full px-2.5 py-1.5 font-mono font-bold bg-white border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">Toko Depan</label>
                <input
                  type="number"
                  required
                  value={stToko}
                  onChange={(e) => setStToko(e.target.value)}
                  className="w-full px-2.5 py-1.5 font-mono font-bold bg-white border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">Gudang Cabang</label>
                <input
                  type="number"
                  required
                  value={stCabang}
                  onChange={(e) => setStCabang(e.target.value)}
                  className="w-full px-2.5 py-1.5 font-mono font-bold bg-white border border-slate-200 rounded-lg"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setNewProductOpen(false)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 font-semibold text-slate-600"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold"
            >
              Simpan Barang Baru
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
