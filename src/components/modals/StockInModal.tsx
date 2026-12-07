'use client';

import React, { useEffect, useState } from 'react';
import { useErp } from '@/context/ErpContext';

export function StockInModal() {
  const { stockInModal, closeStockInModal, entity, fmt, submitStockIn } = useErp();

  const [supSelectVal, setSupSelectVal] = useState('NEW');
  const [supCode, setSupCode] = useState('');
  const [supName, setSupName] = useState('');
  const [supPic, setSupPic] = useState('');
  const [supPhone, setSupPhone] = useState('');
  const [saveNewSup, setSaveNewSup] = useState(true);

  const [sjNo, setSjNo] = useState('');
  const [dateStr, setDateStr] = useState('');
  const [batchStr, setBatchStr] = useState('');
  const [skuId, setSkuId] = useState('');
  const [wh, setWh] = useState('Gudang Utama');
  const [qty, setQty] = useState('20');
  const [unitCost, setUnitCost] = useState('0');
  const [discount, setDiscount] = useState('0');
  const [freight, setFreight] = useState('0');
  const [source, setSource] = useState<'AP' | 'CASH' | 'MODAL'>('AP');
  const [terms, setTerms] = useState('Tempo 30 Hari');
  const [updateHpp, setUpdateHpp] = useState(true);

  useEffect(() => {
    if (!stockInModal) return;
    const defaultSupId = stockInModal.supId || entity.suppliers[0]?.id || 'NEW';
    setSupSelectVal(defaultSupId);

    if (defaultSupId === 'NEW') {
      setSupCode(`SUP-${String(entity.suppliers.length + 1).padStart(3, '0')}`);
      setSupName('');
      setSupPic('');
      setSupPhone('62812');
    } else {
      const sup = entity.suppliers.find((s) => s.id === defaultSupId);
      if (sup) {
        setSupCode(sup.code || 'SUP-001');
        setSupName(sup.name);
        setSupPic(sup.pic || '');
        setSupPhone(sup.phone || '');
      }
    }

    const defaultSkuId = stockInModal.skuId || entity.inventory[0]?.id || '';
    setSkuId(defaultSkuId);
    const item = entity.inventory.find((i) => i.id === defaultSkuId);
    setUnitCost(String(item?.buyPrice ?? 0));

    setSjNo(`SJ-SUP-2026-${String(entity.stockMovements.length + 40).padStart(3, '0')}`);
    setDateStr(new Date().toISOString().split('T')[0]);
    setBatchStr(`LOT-${new Date().getFullYear()}-${String(Math.floor(10 + Math.random() * 89))}`);
    setQty('20');
    setDiscount('0');
    setFreight('0');
    setSource('AP');
    setSaveNewSup(true);
    setUpdateHpp(true);
  }, [stockInModal, entity.suppliers, entity.inventory, entity.stockMovements.length]);

  if (!stockInModal) return null;

  const handleSupplierSelectChange = (val: string) => {
    setSupSelectVal(val);
    if (val === 'NEW') {
      setSupCode(`SUP-${String(entity.suppliers.length + 1).padStart(3, '0')}`);
      setSupName('');
      setSupPic('');
      setSupPhone('62812');
    } else {
      const sup = entity.suppliers.find((s) => s.id === val);
      if (sup) {
        setSupCode(sup.code || 'SUP-001');
        setSupName(sup.name);
        setSupPic(sup.pic || '');
        setSupPhone(sup.phone || '');
      }
    }
  };

  const handleSkuChange = (nextSkuId: string) => {
    setSkuId(nextSkuId);
    const item = entity.inventory.find((i) => i.id === nextSkuId);
    if (item) setUnitCost(String(item.buyPrice));
  };

  const activeSup = entity.suppliers.find((s) => s.id === supSelectVal);
  const badgeText = supSelectVal === 'NEW' ? 'Supplier Baru' : activeSup ? `${activeSup.category} • ${activeSup.terms}` : 'Master Supplier';

  const selectedItem = entity.inventory.find((i) => i.id === skuId);
  const qtyNum = Math.max(0, Number(qty) || 0);
  const costNum = Math.max(0, Number(unitCost) || 0);
  const discNum = Math.max(0, Number(discount) || 0);
  const freightNum = Math.max(0, Number(freight) || 0);
  const netTotal = Math.max(0, qtyNum * costNum - discNum + freightNum);
  const effectiveUnitCost = qtyNum > 0 ? Math.round(netTotal / qtyNum) : costNum;

  const creditLabel =
    source === 'AP'
      ? `2-1001 Hutang Usaha (${supName || 'Supplier'})`
      : source === 'CASH'
      ? '1-1002 Kas / Bank Bisnis'
      : '3-1001 Modal / Saldo Awal Persediaan';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitStockIn({
      skuId,
      wh,
      qty: Math.max(1, qtyNum),
      unitCost: costNum,
      discount: discNum,
      freight: freightNum,
      source,
      terms,
      updateHpp,
      supSelectVal,
      supCode: supCode.trim(),
      supName: supName.trim(),
      supPic: supPic.trim() || 'Admin Sales',
      supPhone: supPhone.trim().replace(/\D/g, '') || '628120000000',
      sjNo: sjNo.trim(),
      dateStr: dateStr || new Date().toISOString().split('T')[0],
      batchStr: batchStr.trim() || '-',
      saveNewSup,
    });
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) closeStockInModal();
      }}
      className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between shrink-0">
          <div>
            <h3 className="font-bold text-sm text-slate-900">Tambah Stok Masuk Gudang &amp; Penerimaan Supplier</h3>
            <p className="text-[11px] text-slate-500">
              Catat identitas PT/Persero Supplier, nomor kode &amp; WA supplier, Surat Jalan, HPP, &amp; jurnal otomatis
            </p>
          </div>
          <button
            type="button"
            onClick={closeStockInModal}
            className="w-7 h-7 rounded-lg hover:bg-slate-100 text-slate-500 text-xs"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-3.5 text-xs overflow-y-auto flex-1">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">
                1. Identitas PT / Persero Supplier &amp; Nomor Supplier
              </span>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                {badgeText}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-medium text-slate-600 mb-1">Pilih Supplier Terdaftar / Input Manual</label>
                <select
                  value={supSelectVal}
                  onChange={(e) => handleSupplierSelectChange(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl font-semibold text-slate-900"
                >
                  {entity.suppliers.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.code || 'SUP'} — {s.name}
                    </option>
                  ))}
                  <option value="NEW">+ Input PT / Persero Supplier Baru...</option>
                </select>
              </div>
              <div>
                <label className="block font-medium text-slate-600 mb-1">Nomor / Kode ID Supplier</label>
                <input
                  type="text"
                  required
                  value={supCode}
                  onChange={(e) => setSupCode(e.target.value)}
                  placeholder="SUP-001"
                  className="w-full px-3 py-2 font-mono bg-white border border-slate-200 rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block font-medium text-slate-600 mb-1">Nama PT / Persero / CV</label>
                <input
                  type="text"
                  required
                  value={supName}
                  onChange={(e) => setSupName(e.target.value)}
                  placeholder="PT Sumber Pangan Nusantara"
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl font-medium"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-600 mb-1">Nama PIC / Sales</label>
                <input
                  type="text"
                  value={supPic}
                  onChange={(e) => setSupPic(e.target.value)}
                  placeholder="Bpk. Hendra Wijaya"
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-600 mb-1">Nomor Telp / WA Supplier</label>
                <input
                  type="text"
                  required
                  value={supPhone}
                  onChange={(e) => setSupPhone(e.target.value)}
                  placeholder="6281299887766"
                  className="w-full px-3 py-2 font-mono bg-white border border-slate-200 rounded-xl"
                />
              </div>
            </div>

            {supSelectVal === 'NEW' && (
              <label className="flex items-center gap-2 pt-0.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={saveNewSup}
                  onChange={(e) => setSaveNewSup(e.target.checked)}
                  className="w-4 h-4 accent-emerald-600"
                />
                <span className="text-slate-700 font-medium">
                  Simpan otomatis PT/Persero Supplier baru ini ke Direktori Master Supplier
                </span>
              </label>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block font-medium text-slate-600 mb-1">No. Surat Jalan / Faktur</label>
              <input
                type="text"
                required
                value={sjNo}
                onChange={(e) => setSjNo(e.target.value)}
                placeholder="SJ-SUP-2026-089"
                className="w-full px-3 py-2 font-mono bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block font-medium text-slate-600 mb-1">Tanggal Penerimaan</label>
              <input
                type="date"
                required
                value={dateStr}
                onChange={(e) => setDateStr(e.target.value)}
                className="w-full px-3 py-2 font-mono bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block font-medium text-slate-600 mb-1">No. Batch / Lot &amp; Exp</label>
              <input
                type="text"
                value={batchStr}
                onChange={(e) => setBatchStr(e.target.value)}
                placeholder="LOT-26A / Exp 2027-12"
                className="w-full px-3 py-2 font-mono bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-slate-600 mb-1">Pilih Produk / SKU</label>
              <select
                value={skuId}
                onChange={(e) => handleSkuChange(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium"
              >
                {entity.inventory.map((it) => (
                  <option key={it.id} value={it.id}>
                    {it.sku} — {it.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-medium text-slate-600 mb-1">Gudang Tujuan Penerimaan</label>
              <select
                value={wh}
                onChange={(e) => setWh(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium"
              >
                <option value="Gudang Utama">Gudang Utama</option>
                <option value="Toko Depan">Toko Depan</option>
                <option value="Gudang Cabang">Gudang Cabang</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2.5">
            <div>
              <label className="block font-medium text-slate-600 mb-1">Jumlah (+ Qty)</label>
              <input
                type="number"
                min="1"
                required
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                className="w-full px-3 py-2 font-mono font-bold bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block font-medium text-slate-600 mb-1">Harga Beli / Unit</label>
              <input
                type="number"
                min="0"
                required
                value={unitCost}
                onChange={(e) => setUnitCost(e.target.value)}
                className="w-full px-3 py-2 font-mono font-bold bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block font-medium text-slate-600 mb-1">Diskon Beli (IDR)</label>
              <input
                type="number"
                min="0"
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
                className="w-full px-3 py-2 font-mono bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block font-medium text-slate-600 mb-1">Ongkir Masuk (IDR)</label>
              <input
                type="number"
                min="0"
                value={freight}
                onChange={(e) => setFreight(e.target.value)}
                className="w-full px-3 py-2 font-mono bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-slate-600 mb-1">Sumber Dana / Lawan Jurnal</label>
              <select
                value={source}
                onChange={(e) => setSource(e.target.value as 'AP' | 'CASH' | 'MODAL')}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium"
              >
                <option value="AP">Hutang Usaha Supplier (2-1001 — Tempo)</option>
                <option value="CASH">Kas / Bank Bisnis (Pembelian Tunai)</option>
                <option value="MODAL">Modal / Saldo Awal Persediaan (3-1001)</option>
              </select>
            </div>
            <div style={{ opacity: source === 'AP' ? 1 : 0.45 }}>
              <label className="block font-medium text-slate-600 mb-1">Termin Pembayaran</label>
              <select
                value={terms}
                onChange={(e) => setTerms(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              >
                <option value="Tempo 14 Hari">Tempo 14 Hari</option>
                <option value="Tempo 30 Hari">Tempo 30 Hari</option>
                <option value="Tempo 45 Hari">Tempo 45 Hari</option>
                <option value="COD / Tunai Saat Terima">COD / Tunai Saat Terima</option>
              </select>
            </div>
          </div>

          <label className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
            <input
              type="checkbox"
              checked={updateHpp}
              onChange={(e) => setUpdateHpp(e.target.checked)}
              className="w-4 h-4 accent-emerald-600"
            />
            <span className="text-slate-700">Perbarui HPP master produk mengikuti harga beli netto efektif baru ini</span>
          </label>

          <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 font-mono text-[11px] space-y-1 text-emerald-950">
            <div className="font-bold">
              Jurnal Penerimaan Barang ({sjNo || '-'} • {supName || 'Supplier'}):
            </div>
            <div className="flex justify-between">
              <span>
                (D) 1-1301 Persediaan Barang ({selectedItem ? selectedItem.name : ''} • Netto {fmt(effectiveUnitCost)}/unit)
              </span>
              <span>{fmt(netTotal)}</span>
            </div>
            <div className="flex justify-between pl-4">
              <span>(K) {creditLabel}</span>
              <span>{fmt(netTotal)}</span>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={closeStockInModal}
              className="px-3.5 py-2 rounded-xl border border-slate-200 font-semibold text-slate-600"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
            >
              Simpan Stok Masuk &amp; Jurnal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
