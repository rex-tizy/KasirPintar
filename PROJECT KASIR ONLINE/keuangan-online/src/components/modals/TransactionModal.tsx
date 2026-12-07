'use client';

import React, { useEffect, useState } from 'react';
import { useErp } from '@/context/ErpContext';

export function TransactionModal() {
  const { txModalMode, closeTxModal, entity, fmt, submitTransaction } = useErp();
  const [mode, setMode] = useState<'pemasukan' | 'pengeluaran' | 'transfer'>('pemasukan');
  const [date, setDate] = useState('');
  const [branch, setBranch] = useState('HQ');
  const [acc1, setAcc1] = useState('');
  const [acc2, setAcc2] = useState('');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');

  const cashAccs = entity.accounts.filter((a) => a.isCash);
  const revAccs = entity.accounts.filter((a) => a.cat === 'Pendapatan' || a.cat === 'Modal');
  const expAccs = entity.accounts.filter((a) => a.cat === 'Beban' || a.cat === 'Kewajiban');

  useEffect(() => {
    if (txModalMode) {
      setMode(txModalMode);
      setDate(new Date().toISOString().split('T')[0]);
      setAmount('');
      setNote('');
    }
  }, [txModalMode]);

  useEffect(() => {
    if (!txModalMode) return;
    if (mode === 'pemasukan') {
      setAcc1(cashAccs[0]?.id || '');
      setAcc2(revAccs[0]?.id || '');
    } else if (mode === 'pengeluaran') {
      setAcc1(expAccs[0]?.id || '');
      setAcc2(cashAccs[0]?.id || '');
    } else {
      setAcc1(cashAccs[0]?.id || '');
      setAcc2(cashAccs[1]?.id || cashAccs[0]?.id || '');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, txModalMode, entity.id]);

  if (!txModalMode) return null;

  const amtNum = Number(amount) || 0;
  const a1Obj = entity.accounts.find((a) => a.id === acc1);
  const a2Obj = entity.accounts.find((a) => a.id === acc2);
  const debAcc = mode === 'transfer' ? a2Obj : a1Obj;
  const credAcc = mode === 'transfer' ? a1Obj : a2Obj;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitTransaction({
      mode,
      date,
      branch,
      acc1,
      acc2,
      amount: amtNum,
      note: note.trim(),
    });
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) closeTxModal();
      }}
      className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-sm text-slate-900">Catat Transaksi Jurnal Ganda (Double-Entry)</h3>
            <p className="text-[11px] text-slate-500">Pratinjau otomatis baris Debit &amp; Kredit seimbang</p>
          </div>
          <button
            type="button"
            onClick={closeTxModal}
            className="w-7 h-7 rounded-lg hover:bg-slate-100 text-slate-500 text-xs"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-3.5 text-xs">
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100">
            {(['pemasukan', 'pengeluaran', 'transfer'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={
                  mode === m
                    ? 'py-1.5 text-xs font-semibold rounded-lg bg-white text-slate-900 shadow-xs capitalize'
                    : 'py-1.5 text-xs font-semibold rounded-lg text-slate-500 capitalize'
                }
              >
                {m === 'transfer' ? 'Transfer Kas' : m}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-slate-600 mb-1">Tanggal</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 font-mono bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block font-medium text-slate-600 mb-1">Cabang</label>
              <select
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              >
                <option value="HQ">Kantor Pusat (HQ)</option>
                <option value="JKT">Cabang Jakarta</option>
                <option value="SBY">Cabang Surabaya</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {mode === 'pemasukan' && (
              <>
                <div>
                  <label className="block font-medium text-slate-600 mb-1">Kas / Bank Tujuan (Debit)</label>
                  <select
                    value={acc1}
                    onChange={(e) => setAcc1(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {cashAccs.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.code} {a.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-slate-600 mb-1">Akun Pendapatan (Kredit)</label>
                  <select
                    value={acc2}
                    onChange={(e) => setAcc2(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {revAccs.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.code} {a.name}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}

            {mode === 'pengeluaran' && (
              <>
                <div>
                  <label className="block font-medium text-slate-600 mb-1">Akun Beban / Biaya (Debit)</label>
                  <select
                    value={acc1}
                    onChange={(e) => setAcc1(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {expAccs.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.code} {a.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-slate-600 mb-1">Kas / Bank Sumber (Kredit)</label>
                  <select
                    value={acc2}
                    onChange={(e) => setAcc2(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {cashAccs.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.code} {a.name}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}

            {mode === 'transfer' && (
              <>
                <div>
                  <label className="block font-medium text-slate-600 mb-1">Dari Rekening (Kredit)</label>
                  <select
                    value={acc1}
                    onChange={(e) => setAcc1(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {cashAccs.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.code} {a.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-slate-600 mb-1">Ke Rekening (Debit)</label>
                  <select
                    value={acc2}
                    onChange={(e) => setAcc2(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {cashAccs.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.code} {a.name}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}
          </div>

          <div>
            <label className="block font-medium text-slate-600 mb-1">Nominal Transaksi (IDR)</label>
            <input
              type="number"
              min="1"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Contoh: 2500000"
              className="w-full px-3 py-2 font-mono font-bold text-sm bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>

          <div>
            <label className="block font-medium text-slate-600 mb-1">Keterangan / Memo Jurnal</label>
            <input
              type="text"
              required
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Contoh: Pembayaran invoice pelanggan / biaya logistik"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>

          {amtNum > entity.approvalThreshold && (
            <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-[11px]">
              Nominal melebihi limit ({fmt(entity.approvalThreshold)}). Transaksi otomatis masuk antrean <b>Approval Owner</b> sebelum mempengaruhi saldo Buku Besar.
            </div>
          )}

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-[11px] space-y-1">
            <div className="text-slate-500 font-semibold">Pratinjau Double-Entry Seimbang:</div>
            <div className="flex justify-between text-emerald-700">
              <span>(D) {debAcc ? `${debAcc.code} ${debAcc.name}` : '-'}</span>
              <span>{fmt(amtNum)}</span>
            </div>
            <div className="flex justify-between text-rose-700 pl-4">
              <span>(K) {credAcc ? `${credAcc.code} ${credAcc.name}` : '-'}</span>
              <span>{fmt(amtNum)}</span>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={closeTxModal}
              className="px-3.5 py-2 rounded-xl border border-slate-200 font-semibold text-slate-600"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
            >
              Posting Jurnal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
