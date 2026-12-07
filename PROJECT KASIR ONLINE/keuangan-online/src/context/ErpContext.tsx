'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  Account,
  BgMode,
  CurrencyCode,
  Entity,
  PosCartItem,
  ReplicationInfo,
  Transaction,
} from '@/lib/types';
import { INITIAL_ENTITIES, INITIAL_REPLICATION } from '@/lib/initialData';
import { fmtMoney, fmtShort } from '@/lib/format';
import { DASHBOARD_BRANCHES, ROUTE_META } from '@/lib/routes';

export interface WaModalPayload {
  partyName: string;
  pic: string;
  phone: string;
  customText?: string;
}

export interface PrintModalPayload {
  docId: string;
  format: 'A4' | 'THERMAL';
}

export interface StockInModalPayload {
  skuId?: string;
  supId?: string;
}

interface ToastState {
  id: number;
  msg: string;
  kind: 'success' | 'error';
}

interface ErpContextValue {
  entities: Entity[];
  entityId: string;
  entity: Entity;
  branch: string;
  currency: CurrencyCode;
  bgMode: BgMode;
  sidebarCollapsed: boolean;
  dashboardTreeOpen: boolean;
  openTabs: string[];
  pathname: string;

  posCart: PosCartItem[];
  posPaymentMethod: string;
  posWarehouse: string;
  depDoneThisMonth: boolean;
  pwaOfflineMode: boolean;
  replication: ReplicationInfo;
  toast: ToastState | null;

  // Modal controls
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  newEntityOpen: boolean;
  setNewEntityOpen: (v: boolean) => void;
  txModalMode: 'pemasukan' | 'pengeluaran' | 'transfer' | null;
  openTxModal: (mode?: 'pemasukan' | 'pengeluaran' | 'transfer') => void;
  closeTxModal: () => void;
  jrnDetailId: string | null;
  setJrnDetailId: (id: string | null) => void;
  newAccountOpen: boolean;
  setNewAccountOpen: (v: boolean) => void;
  newQuoteOpen: boolean;
  setNewQuoteOpen: (v: boolean) => void;
  newPoOpen: boolean;
  setNewPoOpen: (v: boolean) => void;
  waModal: WaModalPayload | null;
  openWaModal: (partyName: string, pic: string, phone: string, customText?: string) => void;
  closeWaModal: () => void;
  printModal: PrintModalPayload | null;
  openPrintPreview: (docId: string, format?: 'A4' | 'THERMAL') => void;
  setPrintFormat: (format: 'A4' | 'THERMAL') => void;
  closePrintModal: () => void;
  returnModalKind: 'SALES' | 'PURCHASE' | null;
  setReturnModalKind: (k: 'SALES' | 'PURCHASE' | null) => void;
  barcodeSkuId: string | null;
  setBarcodeSkuId: (id: string | null) => void;
  stockInModal: StockInModalPayload | null;
  openStockInModal: (skuId?: string, supId?: string) => void;
  closeStockInModal: () => void;
  newProductOpen: boolean;
  setNewProductOpen: (v: boolean) => void;

  // Actions & helpers
  fmt: (idr: number) => string;
  fmtCompact: (idr: number) => string;
  showToast: (msg: string, kind?: 'success' | 'error') => void;
  addAuditLog: (action: string) => void;
  navigate: (path: string) => void;
  closeTab: (path: string) => void;
  closeOtherTabs: () => void;
  toggleSidebarCollapse: () => void;
  toggleDashboardTree: () => void;
  setBranch: (b: string) => void;
  setCurrency: (c: CurrencyCode) => void;
  switchEntity: (id: string) => void;
  cycleBgMode: () => void;
  toggleOptionalModule: (key: 'manufaktur' | 'proyek', enabled: boolean) => void;
  createEntity: (name: string, type: string, bal: number) => void;

  getFilteredTxs: (ent?: Entity) => Transaction[];
  getAccBalance: (accId: string, ent?: Entity) => number;
  getMetrics: (ent?: Entity) => {
    cashAccounts: Account[];
    totalCash: number;
    income: number;
    expense: number;
    net: number;
    ar: number;
    ap: number;
    pendingCount: number;
  };

  submitTransaction: (data: {
    mode: 'pemasukan' | 'pengeluaran' | 'transfer';
    date: string;
    branch: string;
    acc1: string;
    acc2: string;
    amount: number;
    note: string;
  }) => void;
  approveTransaction: (txId: string, approved: boolean) => void;
  voidTransaction: (txId: string) => void;
  createCashAccount: (data: { name: string; channel: 'Bank' | 'Tunai' | 'E-Wallet'; no: string; bal: number }) => void;
  toggleReconcile: (txId: string, checked: boolean) => void;

  createQuotation: (data: { customer: string; pic: string; scale: 'Grosir' | 'Eceran'; qty: number; total: number }) => void;
  convertSalesStage: (id: string) => void;
  markInvoicePaid: (id: string) => void;
  createPO: (data: { supplier: string; warehouse: string; total: number }) => void;
  convertPurchaseStage: (id: string) => void;
  payBill: (id: string) => void;
  submitReturn: (data: { kind: 'SALES' | 'PURCHASE'; refId: string; skuId: string; qty: number; reason: string }) => void;

  setHppMethod: (method: 'Moving Average' | 'FIFO') => void;
  setApprovalThreshold: (val: number) => void;
  submitStockIn: (data: {
    skuId: string;
    wh: string;
    qty: number;
    unitCost: number;
    discount: number;
    freight: number;
    source: 'AP' | 'CASH' | 'MODAL';
    terms: string;
    updateHpp: boolean;
    supSelectVal: string;
    supCode: string;
    supName: string;
    supPic: string;
    supPhone: string;
    sjNo: string;
    dateStr: string;
    batchStr: string;
    saveNewSup: boolean;
  }) => void;
  createNewProduct: (data: {
    name: string;
    unit: string;
    sku: string;
    barcode: string;
    buyPrice: number;
    retailPrice: number;
    wholesalePrice: number;
    minW: number;
    stUtama: number;
    stToko: number;
    stCabang: number;
  }) => void;
  transferStock: (skuId: string, from: string, to: string, qty: number) => boolean;
  submitOpname: (
    opWh: string,
    items: { id: string; phys: number; newCost: number; newRetail: number; newWhole: number }[]
  ) => void;

  setPosPaymentMethod: (pm: string) => void;
  setPosWarehouse: (wh: string) => void;
  addToPosCart: (skuId: string) => void;
  updatePosQty: (skuId: string, delta: number) => void;
  setPosQtyDirect: (skuId: string, rawVal: string) => void;
  scanBarcodePos: (code: string) => void;
  checkoutPOS: () => void;

  runMonthlyDepreciation: () => void;
  disposeAsset: (assetId: string, salePrice: number) => void;
  executeWorkOrder: (bomId: string, batch: number) => void;
  updateTeamRole: (idx: number, role: string) => void;
  executeBulkImport: (importType: 'produk' | 'pelanggan' | 'supplier') => void;
  importMarketplaceSettlement: () => void;
  setPwaOfflineMode: (v: boolean) => void;
  triggerReplicationSync: () => void;
}

const ErpContext = createContext<ErpContextValue | null>(null);

export function ErpProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname() || '/';

  const [entities, setEntities] = useState<Entity[]>(() => structuredClone(INITIAL_ENTITIES));
  const [entityId, setEntityId] = useState<string>('ent-maju');
  const [branch, setBranchState] = useState<string>('ALL');
  const [currency, setCurrencyState] = useState<CurrencyCode>('IDR');
  const [bgMode, setBgMode] = useState<BgMode>('NET');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [dashboardTreeOpen, setDashboardTreeOpen] = useState<boolean>(true);
  const [openTabs, setOpenTabs] = useState<string[]>(['/']);

  const [posCart, setPosCart] = useState<PosCartItem[]>([
    { skuId: 'sku-1', qty: 4 },
    { skuId: 'sku-2', qty: 12 },
  ]);
  const [posPaymentMethod, setPosPaymentMethod] = useState<string>('QRIS');
  const [posWarehouse, setPosWarehouse] = useState<string>('Toko Depan');
  const [depDoneThisMonth, setDepDoneThisMonth] = useState<boolean>(false);
  const [pwaOfflineMode, setPwaOfflineModeState] = useState<boolean>(false);
  const [replication, setReplication] = useState<ReplicationInfo>(INITIAL_REPLICATION);
  const [toast, setToast] = useState<ToastState | null>(null);

  // Modals
  const [searchOpen, setSearchOpen] = useState(false);
  const [newEntityOpen, setNewEntityOpen] = useState(false);
  const [txModalMode, setTxModalMode] = useState<'pemasukan' | 'pengeluaran' | 'transfer' | null>(null);
  const [jrnDetailId, setJrnDetailId] = useState<string | null>(null);
  const [newAccountOpen, setNewAccountOpen] = useState(false);
  const [newQuoteOpen, setNewQuoteOpen] = useState(false);
  const [newPoOpen, setNewPoOpen] = useState(false);
  const [waModal, setWaModal] = useState<WaModalPayload | null>(null);
  const [printModal, setPrintModal] = useState<PrintModalPayload | null>(null);
  const [returnModalKind, setReturnModalKind] = useState<'SALES' | 'PURCHASE' | null>(null);
  const [barcodeSkuId, setBarcodeSkuId] = useState<string | null>(null);
  const [stockInModal, setStockInModal] = useState<StockInModalPayload | null>(null);
  const [newProductOpen, setNewProductOpen] = useState(false);

  const entity = entities.find((e) => e.id === entityId) || entities[0];

  // Sync openTabs when URL changes directly
  useEffect(() => {
    if (ROUTE_META[pathname]) {
      setOpenTabs((prev) => (prev.includes(pathname) ? prev : [...prev, pathname]));
      if (DASHBOARD_BRANCHES.some((b) => b.path === pathname)) {
        setDashboardTreeOpen(true);
      }
    }
  }, [pathname]);

  const showToast = useCallback((msg: string, kind: 'success' | 'error' = 'success') => {
    const id = Date.now();
    setToast({ id, msg, kind });
    setTimeout(() => {
      setToast((curr) => (curr && curr.id === id ? null : curr));
    }, 2800);
  }, []);

  const fmt = useCallback((idr: number) => fmtMoney(idr, currency), [currency]);
  const fmtCompact = useCallback((idr: number) => fmtShort(idr, currency), [currency]);

  const updateCurrentEntity = useCallback(
    (updater: (ent: Entity) => Entity) => {
      setEntities((prev) => prev.map((e) => (e.id === entity.id ? updater(e) : e)));
    },
    [entity.id]
  );

  const addAuditLog = useCallback(
    (action: string) => {
      updateCurrentEntity((ent) => ({
        ...ent,
        auditLogs: [
          { time: 'Baru saja', user: 'Raka (Owner)', action, ip: '182.1.44.19' },
          ...ent.auditLogs,
        ],
      }));
    },
    [updateCurrentEntity]
  );

  const navigate = useCallback(
    (path: string) => {
      const target = ROUTE_META[path] ? path : '/';
      setOpenTabs((prev) => (prev.includes(target) ? prev : [...prev, target]));
      if (DASHBOARD_BRANCHES.some((b) => b.path === target)) {
        setDashboardTreeOpen(true);
      }
      router.push(target);
    },
    [router]
  );

  const closeTab = useCallback(
    (path: string) => {
      setOpenTabs((prev) => {
        const idx = prev.indexOf(path);
        if (idx === -1) return prev;
        if (prev.length === 1) {
          if (path === '/') return prev;
          router.push('/');
          return ['/'];
        }
        const next = prev.filter((t) => t !== path);
        if (pathname === path) {
          const nextIdx = Math.min(idx, next.length - 1);
          router.push(next[nextIdx]);
        }
        return next;
      });
    },
    [pathname, router]
  );

  const closeOtherTabs = useCallback(() => {
    setOpenTabs([pathname]);
    showToast('Tab lainnya ditutup');
  }, [pathname, showToast]);

  const toggleSidebarCollapse = useCallback(() => {
    setSidebarCollapsed((v) => !v);
  }, []);

  const toggleDashboardTree = useCallback(() => {
    if (sidebarCollapsed) {
      setSidebarCollapsed(false);
      setDashboardTreeOpen(true);
    } else {
      setDashboardTreeOpen((v) => !v);
    }
  }, [sidebarCollapsed]);

  const setBranch = useCallback(
    (b: string) => {
      setBranchState(b);
      showToast(`Cabang: ${b === 'ALL' ? 'Semua Cabang (Konsolidasi)' : b}`);
    },
    [showToast]
  );

  const setCurrency = useCallback(
    (c: CurrencyCode) => {
      setCurrencyState(c);
      showToast(`Mata uang: ${c}`);
    },
    [showToast]
  );

  const switchEntity = useCallback(
    (id: string) => {
      const targetEnt = entities.find((e) => e.id === id);
      if (!targetEnt) return;
      setEntityId(id);
      setPosCart([]);
      setOpenTabs((prev) => {
        const filtered = prev.filter((t) => {
          if (t === '/manufaktur' && !targetEnt.modules.manufaktur) return false;
          if (t === '/proyek' && !targetEnt.modules.proyek) return false;
          return true;
        });
        return filtered.length ? filtered : ['/'];
      });
      if (
        (pathname === '/manufaktur' && !targetEnt.modules.manufaktur) ||
        (pathname === '/proyek' && !targetEnt.modules.proyek)
      ) {
        router.push('/');
      }
      showToast(`Entitas aktif: ${targetEnt.name}`);
    },
    [entities, pathname, router, showToast]
  );

  const cycleBgMode = useCallback(() => {
    const modes: BgMode[] = ['NET', 'WAVES', 'OFF'];
    setBgMode((curr) => {
      const next = modes[(modes.indexOf(curr) + 1) % modes.length];
      showToast(`Visual latar hero: 3D ${next}`);
      return next;
    });
  }, [showToast]);

  const toggleOptionalModule = useCallback(
    (key: 'manufaktur' | 'proyek', enabled: boolean) => {
      updateCurrentEntity((ent) => ({
        ...ent,
        modules: { ...ent.modules, [key]: enabled },
      }));
      const modPath = key === 'manufaktur' ? '/manufaktur' : '/proyek';
      if (!enabled) {
        setOpenTabs((prev) => {
          const next = prev.filter((t) => t !== modPath);
          return next.length ? next : ['/'];
        });
        if (pathname === modPath) router.push('/');
      }
      showToast(
        `Modul ${key === 'manufaktur' ? 'Manufaktur (BOM)' : 'Proyek Kontraktor'} ${
          enabled ? 'diaktifkan' : 'dinonaktifkan'
        }`
      );
    },
    [pathname, router, showToast, updateCurrentEntity]
  );

  const createEntity = useCallback(
    (name: string, type: string, bal: number) => {
      const newId = 'ent-' + Date.now();
      const pfx = 'e' + entities.length;
      const defaultAccounts: Account[] = [
        { id: `${pfx}-kas`, code: '1-1001', name: 'Kas Tunai Utama', cat: 'Aset', normal: 'Debit', isCash: true, channel: 'Tunai', no: 'Laci-01' },
        { id: `${pfx}-bca`, code: '1-1002', name: 'Bank BCA Operasional', cat: 'Aset', normal: 'Debit', isCash: true, channel: 'Bank', no: '8810-9921-01' },
        { id: `${pfx}-qris`, code: '1-1004', name: 'QRIS / E-Wallet Settlement', cat: 'Aset', normal: 'Debit', isCash: true, channel: 'E-Wallet', no: 'NMID-7710' },
        { id: `${pfx}-ar`, code: '1-1201', name: 'Piutang Usaha (AR)', cat: 'Aset', normal: 'Debit', isCash: false },
        { id: `${pfx}-inv`, code: '1-1301', name: 'Persediaan Barang', cat: 'Aset', normal: 'Debit', isCash: false },
        { id: `${pfx}-ast`, code: '1-2101', name: 'Aset Tetap', cat: 'Aset', normal: 'Debit', isCash: false },
        { id: `${pfx}-dep`, code: '1-2109', name: 'Akumulasi Penyusutan', cat: 'Aset', normal: 'Kredit', isCash: false },
        { id: `${pfx}-ap`, code: '2-1001', name: 'Hutang Usaha Supplier (AP)', cat: 'Kewajiban', normal: 'Kredit', isCash: false },
        { id: `${pfx}-cap`, code: '3-1001', name: 'Modal Disetor Pemilik', cat: 'Modal', normal: 'Kredit', isCash: false },
        { id: `${pfx}-rev`, code: '4-1001', name: 'Pendapatan Usaha', cat: 'Pendapatan', normal: 'Kredit', isCash: false },
        { id: `${pfx}-cogs`, code: '5-1001', name: 'Harga Pokok Penjualan', cat: 'Beban', normal: 'Debit', isCash: false },
        { id: `${pfx}-opex`, code: '5-2001', name: 'Beban Operasional Umum', cat: 'Beban', normal: 'Debit', isCash: false },
      ];

      const initialTxs: Transaction[] =
        bal > 0
          ? [
              {
                id: `JRN-INIT-${Date.now().toString().slice(-3)}`,
                date: new Date().toISOString().split('T')[0],
                branch: 'HQ',
                type: 'modal',
                note: `Setoran Modal Awal ${name}`,
                reconciled: true,
                status: 'POSTED',
                user: 'Raka (Owner)',
                entries: [
                  { accId: `${pfx}-bca`, debit: bal, credit: 0 },
                  { accId: `${pfx}-cap`, debit: 0, credit: bal },
                ],
              },
            ]
          : [];

      const newEnt: Entity = {
        id: newId,
        name,
        type,
        address: 'Jakarta, Indonesia',
        npwp: '09.112.440.1-011.000',
        hppMethod: 'Moving Average',
        approvalThreshold: 5000000,
        modules: { manufaktur: type.includes('Manufaktur'), proyek: type.includes('Kontraktor') },
        tax: { ppnRate: 11, pphUmkm: true },
        security: { twoFA: true, aes256: true },
        cashflowMonthly: [
          { m: 'Jul', inVal: 15000000, outVal: 8000000 },
          { m: 'Agu', inVal: 18000000, outVal: 9000000 },
          { m: 'Sep', inVal: 22000000, outVal: 11000000 },
          { m: 'Okt', inVal: 25000000, outVal: 12000000 },
          { m: 'Nov', inVal: 29000000, outVal: 14000000 },
          { m: 'Des', inVal: Math.max(30000000, bal), outVal: 15000000 },
        ],
        accounts: defaultAccounts,
        transactions: initialTxs,
        salesDocs: [],
        purchaseDocs: [],
        returns: [],
        suppliers: [],
        inventory: [],
        stockMovements: [],
        assets: [],
        manufacturing: { boms: [], workOrders: [] },
        projects: [],
        team: [{ name: 'Raka Pratama', email: 'owner@keuangan.online', role: 'Owner', branch: 'Semua Cabang', twoFA: true }],
        auditLogs: [{ time: 'Baru saja', user: 'Raka (Owner)', action: `Membuat entitas ${name} & generate 12 COA default`, ip: '182.1.44.19' }],
      };

      setEntities((prev) => [...prev, newEnt]);
      setEntityId(newId);
      setPosCart([]);
      setNewEntityOpen(false);
      showToast(`Entitas aktif: ${name}`);
    },
    [entities.length, showToast]
  );

  const getFilteredTxs = useCallback(
    (ent: Entity = entity) => {
      if (branch === 'ALL') return ent.transactions;
      return ent.transactions.filter((t) => t.branch === branch || t.type === 'modal');
    },
    [branch, entity]
  );

  const getAccBalance = useCallback(
    (accId: string, ent: Entity = entity) => {
      const acc = ent.accounts.find((a) => a.id === accId);
      if (!acc) return 0;
      let d = 0;
      let c = 0;
      getFilteredTxs(ent).forEach((tx) => {
        if (tx.status === 'PENDING_APPROVAL' || tx.status === 'REJECTED') return;
        tx.entries.forEach((e) => {
          if (e.accId === accId) {
            d += Number(e.debit || 0);
            c += Number(e.credit || 0);
          }
        });
      });
      return acc.normal === 'Debit' ? d - c : c - d;
    },
    [entity, getFilteredTxs]
  );

  const getMetrics = useCallback(
    (ent: Entity = entity) => {
      const cashAccounts = ent.accounts.filter((a) => a.isCash);
      const totalCash = cashAccounts.reduce((s, a) => s + getAccBalance(a.id, ent), 0);
      let income = 0;
      let expense = 0;
      getFilteredTxs(ent).forEach((tx) => {
        if (tx.status === 'PENDING_APPROVAL' || tx.status === 'REJECTED') return;
        tx.entries.forEach((e) => {
          const acc = ent.accounts.find((a) => a.id === e.accId);
          if (!acc) return;
          if (acc.cat === 'Pendapatan') income += Number(e.credit || 0) - Number(e.debit || 0);
          if (acc.cat === 'Beban') expense += Number(e.debit || 0) - Number(e.credit || 0);
        });
      });
      const ar = ent.salesDocs.filter((d) => d.stage === 'INVOICE').reduce((s, d) => s + Math.max(0, d.total - d.paid), 0);
      const ap = ent.suppliers.reduce((s, sup) => s + (sup.activeDebt || 0), 0);
      const pendingCount = ent.transactions.filter((t) => t.status === 'PENDING_APPROVAL').length;
      return { cashAccounts, totalCash, income, expense, net: income - expense, ar, ap, pendingCount };
    },
    [entity, getAccBalance, getFilteredTxs]
  );

  // Modals helpers
  const openTxModal = useCallback((mode: 'pemasukan' | 'pengeluaran' | 'transfer' = 'pemasukan') => {
    setTxModalMode(mode);
  }, []);
  const closeTxModal = useCallback(() => setTxModalMode(null), []);
  const openWaModal = useCallback((partyName: string, pic: string, phone: string, customText?: string) => {
    setWaModal({ partyName, pic, phone, customText });
  }, []);
  const closeWaModal = useCallback(() => setWaModal(null), []);
  const openPrintPreview = useCallback((docId: string, format: 'A4' | 'THERMAL' = 'A4') => {
    setPrintModal({ docId, format });
  }, []);
  const setPrintFormat = useCallback((format: 'A4' | 'THERMAL') => {
    setPrintModal((prev) => (prev ? { ...prev, format } : prev));
  }, []);
  const closePrintModal = useCallback(() => setPrintModal(null), []);
  const openStockInModal = useCallback(
    (skuId?: string, supId?: string) => {
      if (!entity.inventory.length) {
        showToast('Tambahkan minimal 1 barang terlebih dahulu.', 'error');
        setNewProductOpen(true);
        return;
      }
      setStockInModal({ skuId, supId });
    },
    [entity.inventory.length, showToast]
  );
  const closeStockInModal = useCallback(() => setStockInModal(null), []);

  // Transaction actions
  const submitTransaction = useCallback(
    (data: {
      mode: 'pemasukan' | 'pengeluaran' | 'transfer';
      date: string;
      branch: string;
      acc1: string;
      acc2: string;
      amount: number;
      note: string;
    }) => {
      if (data.mode === 'transfer' && data.acc1 === data.acc2) {
        showToast('Rekening asal dan tujuan tidak boleh sama.', 'error');
        return;
      }
      const needsApproval = data.amount > entity.approvalThreshold;
      const debId = data.mode === 'transfer' ? data.acc2 : data.acc1;
      const credId = data.mode === 'transfer' ? data.acc1 : data.acc2;

      updateCurrentEntity((ent) => ({
        ...ent,
        transactions: [
          ...ent.transactions,
          {
            id: `JRN-2026-${String(ent.transactions.length + 1).padStart(3, '0')}`,
            date: data.date,
            branch: data.branch,
            type: data.mode,
            note: data.note,
            reconciled: false,
            status: needsApproval ? 'PENDING_APPROVAL' : 'POSTED',
            user: 'Raka (Owner)',
            entries: [
              { accId: debId, debit: data.amount, credit: 0 },
              { accId: credId, debit: 0, credit: data.amount },
            ],
          },
        ],
      }));
      setTxModalMode(null);
      showToast(needsApproval ? 'Transaksi disimpan & menunggu Approval Owner!' : 'Jurnal seimbang berhasil diposting!');
    },
    [entity.approvalThreshold, showToast, updateCurrentEntity]
  );

  const approveTransaction = useCallback(
    (txId: string, approved: boolean) => {
      updateCurrentEntity((ent) => ({
        ...ent,
        transactions: ent.transactions.map((t) =>
          t.id === txId ? { ...t, status: approved ? 'POSTED' : 'REJECTED' } : t
        ),
        auditLogs: [
          {
            time: 'Baru saja',
            user: 'Raka (Owner)',
            action: `${approved ? 'Menyetujui' : 'Menolak'} transaksi ${txId}`,
            ip: '182.1.44.19',
          },
          ...ent.auditLogs,
        ],
      }));
      showToast(approved ? `${txId} disetujui & diposting ke Buku Besar!` : `${txId} ditolak.`, approved ? 'success' : 'error');
    },
    [showToast, updateCurrentEntity]
  );

  const voidTransaction = useCallback(
    (txId: string) => {
      const target = entity.transactions.find((t) => t.id === txId);
      if (!target || target.status === 'VOID') return;
      const revId = `REV-${target.id}`;
      updateCurrentEntity((ent) => ({
        ...ent,
        transactions: [
          ...ent.transactions.map((t) => (t.id === txId ? { ...t, status: 'VOID' as const } : t)),
          {
            id: revId,
            date: new Date().toISOString().split('T')[0],
            branch: target.branch,
            type: 'reversal',
            note: `[JURNAL PEMBALIK] ${target.note}`,
            reconciled: false,
            status: 'POSTED',
            user: 'Sistem Audit Trail',
            entries: target.entries.map((e) => ({ accId: e.accId, debit: e.credit, credit: e.debit })),
          },
        ],
        auditLogs: [
          { time: 'Baru saja', user: 'Raka (Owner)', action: `Void transaksi ${txId} -> Terbit ${revId}`, ip: '182.1.44.19' },
          ...ent.auditLogs,
        ],
      }));
      setJrnDetailId(null);
      showToast(`Transaksi di-VOID & Jurnal Pembalik ${revId} diterbitkan!`);
    },
    [entity.transactions, showToast, updateCurrentEntity]
  );

  const createCashAccount = useCallback(
    (data: { name: string; channel: 'Bank' | 'Tunai' | 'E-Wallet'; no: string; bal: number }) => {
      const newId = 'acc-' + Date.now();
      const code = '1-10' + String(entity.accounts.filter((a) => a.isCash).length + 1).padStart(2, '0');
      const capAcc = entity.accounts.find((a) => a.cat === 'Modal') || entity.accounts[0];

      updateCurrentEntity((ent) => ({
        ...ent,
        accounts: [
          ...ent.accounts,
          { id: newId, code, name: data.name, cat: 'Aset', normal: 'Debit', isCash: true, channel: data.channel, no: data.no || 'Rek-Baru' },
        ],
        transactions:
          data.bal > 0
            ? [
                ...ent.transactions,
                {
                  id: `JRN-ACC-${ent.transactions.length + 1}`,
                  date: new Date().toISOString().split('T')[0],
                  branch: 'HQ',
                  type: 'modal',
                  note: `Saldo Awal ${data.name}`,
                  reconciled: true,
                  status: 'POSTED',
                  user: 'Raka (Owner)',
                  entries: [
                    { accId: newId, debit: data.bal, credit: 0 },
                    { accId: capAcc.id, debit: 0, credit: data.bal },
                  ],
                },
              ]
            : ent.transactions,
      }));
      setNewAccountOpen(false);
      showToast(`Rekening ${data.name} berhasil ditambahkan!`);
    },
    [entity.accounts, showToast, updateCurrentEntity]
  );

  const toggleReconcile = useCallback(
    (txId: string, checked: boolean) => {
      updateCurrentEntity((ent) => ({
        ...ent,
        transactions: ent.transactions.map((t) => (t.id === txId ? { ...t, reconciled: checked } : t)),
        auditLogs: [
          {
            time: 'Baru saja',
            user: 'Raka (Owner)',
            action: `Rekonsiliasi ${txId}: ${checked ? 'Terverifikasi' : 'Dibatalkan'}`,
            ip: '182.1.44.19',
          },
          ...ent.auditLogs,
        ],
      }));
      showToast(`${txId} ${checked ? 'terverifikasi rekonsiliasi bank' : 'batal rekonsiliasi'}`);
    },
    [showToast, updateCurrentEntity]
  );

  // Sales & Purchase
  const createQuotation = useCallback(
    (data: { customer: string; pic: string; scale: 'Grosir' | 'Eceran'; qty: number; total: number }) => {
      const id = `SO-2026-${100 + entity.salesDocs.length + 1}`;
      updateCurrentEntity((ent) => ({
        ...ent,
        salesDocs: [
          {
            id,
            stage: 'QUOTATION',
            customer: data.customer,
            pic: data.pic,
            phone: '6281288990011',
            scale: data.scale,
            qty: data.qty,
            date: new Date().toISOString().split('T')[0],
            dueDays: 0,
            total: data.total,
            paid: 0,
            courier: '-',
            resi: '-',
            qrisLink: `https://pay.keuangan.online/qris/${id}`,
            items: [{ name: 'Pesanan Dagang Terpadu', qty: data.qty, price: Math.round(data.total / Math.max(1, data.qty)) }],
          },
          ...ent.salesDocs,
        ],
      }));
      setNewQuoteOpen(false);
      showToast(`Penawaran ${id} berhasil diterbitkan!`);
    },
    [entity.salesDocs.length, showToast, updateCurrentEntity]
  );

  const convertSalesStage = useCallback(
    (id: string) => {
      const doc = entity.salesDocs.find((d) => d.id === id);
      if (!doc) return;
      if (doc.stage === 'QUOTATION') {
        const resi = 'SCP' + Math.floor(100000000 + Math.random() * 900000000);
        updateCurrentEntity((ent) => ({
          ...ent,
          salesDocs: ent.salesDocs.map((d) => (d.id === id ? { ...d, stage: 'DELIVERY', courier: 'SiCepat Cargo', resi } : d)),
        }));
        showToast(`${doc.id} → Surat Jalan (${resi})`);
      } else if (doc.stage === 'DELIVERY') {
        const newId = doc.id.replace('SO-', 'INV-');
        updateCurrentEntity((ent) => ({
          ...ent,
          salesDocs: ent.salesDocs.map((d) => (d.id === id ? { ...d, stage: 'INVOICE', id: newId } : d)),
        }));
        showToast(`Terbit ${newId} & Piutang Usaha!`);
      }
    },
    [entity.salesDocs, showToast, updateCurrentEntity]
  );

  const markInvoicePaid = useCallback(
    (id: string) => {
      const doc = entity.salesDocs.find((d) => d.id === id);
      if (!doc) return;
      const rem = doc.total - doc.paid;
      if (rem <= 0) return;
      const cashAcc = entity.accounts.find((a) => a.isCash) || entity.accounts[0];
      const revAcc = entity.accounts.find((a) => a.cat === 'Pendapatan') || entity.accounts[0];

      updateCurrentEntity((ent) => ({
        ...ent,
        salesDocs: ent.salesDocs.map((d) => (d.id === id ? { ...d, paid: d.total } : d)),
        transactions: [
          ...ent.transactions,
          {
            id: `JRN-AR-${ent.transactions.length + 1}`,
            date: new Date().toISOString().split('T')[0],
            branch: branch === 'ALL' ? 'HQ' : branch,
            type: 'pemasukan',
            note: `Pelunasan ${doc.id} — ${doc.customer}`,
            reconciled: true,
            status: 'POSTED',
            user: 'Sistem Penjualan',
            entries: [
              { accId: cashAcc.id, debit: rem, credit: 0 },
              { accId: revAcc.id, debit: 0, credit: rem },
            ],
          },
        ],
      }));
      showToast(`Pelunasan ${doc.id} masuk ke ${cashAcc.name}!`);
    },
    [branch, entity.accounts, entity.salesDocs, showToast, updateCurrentEntity]
  );

  const createPO = useCallback(
    (data: { supplier: string; warehouse: string; total: number }) => {
      const id = `PO-2026-${40 + entity.purchaseDocs.length + 1}`;
      updateCurrentEntity((ent) => ({
        ...ent,
        purchaseDocs: [
          {
            id,
            stage: 'PO',
            supplier: data.supplier,
            date: new Date().toISOString().split('T')[0],
            total: data.total,
            paid: 0,
            dueDate: '2026-12-30',
            warehouse: data.warehouse,
          },
          ...ent.purchaseDocs,
        ],
      }));
      setNewPoOpen(false);
      showToast(`Purchase Order ${id} diterbitkan!`);
    },
    [entity.purchaseDocs.length, showToast, updateCurrentEntity]
  );

  const convertPurchaseStage = useCallback(
    (id: string) => {
      const doc = entity.purchaseDocs.find((d) => d.id === id);
      if (!doc) return;
      if (doc.stage === 'PO') {
        updateCurrentEntity((ent) => ({
          ...ent,
          purchaseDocs: ent.purchaseDocs.map((d) => (d.id === id ? { ...d, stage: 'RECEIVED' } : d)),
        }));
        showToast(`Barang dari ${doc.supplier} diterima di ${doc.warehouse}`);
      } else if (doc.stage === 'RECEIVED') {
        const newId = doc.id.replace('PO-', 'BILL-');
        updateCurrentEntity((ent) => ({
          ...ent,
          purchaseDocs: ent.purchaseDocs.map((d) => (d.id === id ? { ...d, stage: 'BILL', id: newId } : d)),
        }));
        showToast(`Tagihan ${newId} dicatat!`);
      }
    },
    [entity.purchaseDocs, showToast, updateCurrentEntity]
  );

  const payBill = useCallback(
    (id: string) => {
      const doc = entity.purchaseDocs.find((d) => d.id === id);
      if (!doc) return;
      const rem = doc.total - doc.paid;
      if (rem <= 0) return;
      const cashAcc = entity.accounts.find((a) => a.isCash) || entity.accounts[0];
      const expAcc = entity.accounts.find((a) => a.cat === 'Beban') || entity.accounts[0];

      updateCurrentEntity((ent) => ({
        ...ent,
        purchaseDocs: ent.purchaseDocs.map((d) => (d.id === id ? { ...d, paid: d.total } : d)),
        transactions: [
          ...ent.transactions,
          {
            id: `JRN-AP-${ent.transactions.length + 1}`,
            date: new Date().toISOString().split('T')[0],
            branch: 'HQ',
            type: 'pengeluaran',
            note: `Pelunasan Tagihan ${doc.id} — ${doc.supplier}`,
            reconciled: true,
            status: 'POSTED',
            user: 'Raka (Owner)',
            entries: [
              { accId: expAcc.id, debit: rem, credit: 0 },
              { accId: cashAcc.id, debit: 0, credit: rem },
            ],
          },
        ],
      }));
      showToast(`Tagihan ke ${doc.supplier} lunas!`);
    },
    [entity.accounts, entity.purchaseDocs, showToast, updateCurrentEntity]
  );

  const submitReturn = useCallback(
    (data: { kind: 'SALES' | 'PURCHASE'; refId: string; skuId: string; qty: number; reason: string }) => {
      const item = entity.inventory.find((i) => i.id === data.skuId);
      if (!item) return;
      const unitVal = data.kind === 'SALES' ? item.wholesalePrice : item.buyPrice;
      const amount = unitVal * data.qty;

      updateCurrentEntity((ent) => {
        if (data.kind === 'SALES') {
          const sDoc = ent.salesDocs.find((d) => d.id === data.refId);
          return {
            ...ent,
            inventory: ent.inventory.map((i) =>
              i.id === data.skuId
                ? { ...i, stocks: { ...i.stocks, 'Gudang Utama': (i.stocks['Gudang Utama'] || 0) + data.qty } }
                : i
            ),
            salesDocs: ent.salesDocs.map((d) =>
              d.id === data.refId ? { ...d, total: Math.max(0, d.total - amount) } : d
            ),
            returns: [
              {
                id: `CN-2026-${String(ent.returns.length + 1).padStart(3, '0')}`,
                kind: 'SALES',
                refId: data.refId,
                party: sDoc ? sDoc.customer : 'Pelanggan',
                item: item.name,
                qty: data.qty,
                amount,
                reason: data.reason,
                date: new Date().toISOString().split('T')[0],
              },
              ...ent.returns,
            ],
            auditLogs: [
              { time: 'Baru saja', user: 'Raka (Owner)', action: `Nota Retur SALES (${data.refId}): ${data.qty}x ${item.name}`, ip: '182.1.44.19' },
              ...ent.auditLogs,
            ],
          };
        } else {
          const pDoc = ent.purchaseDocs.find((d) => d.id === data.refId);
          return {
            ...ent,
            inventory: ent.inventory.map((i) =>
              i.id === data.skuId
                ? { ...i, stocks: { ...i.stocks, 'Gudang Utama': (i.stocks['Gudang Utama'] || 0) - data.qty } }
                : i
            ),
            purchaseDocs: ent.purchaseDocs.map((d) =>
              d.id === data.refId ? { ...d, total: Math.max(0, d.total - amount) } : d
            ),
            returns: [
              {
                id: `DN-2026-${String(ent.returns.length + 1).padStart(3, '0')}`,
                kind: 'PURCHASE',
                refId: data.refId,
                party: pDoc ? pDoc.supplier : 'Supplier',
                item: item.name,
                qty: data.qty,
                amount,
                reason: data.reason,
                date: new Date().toISOString().split('T')[0],
              },
              ...ent.returns,
            ],
            auditLogs: [
              { time: 'Baru saja', user: 'Raka (Owner)', action: `Nota Retur PURCHASE (${data.refId}): ${data.qty}x ${item.name}`, ip: '182.1.44.19' },
              ...ent.auditLogs,
            ],
          };
        }
      });

      setReturnModalKind(null);
      showToast(
        data.kind === 'SALES'
          ? `Credit Note diterbitkan & ${data.qty} ${item.unit} dikembalikan ke Gudang Utama!`
          : `Debit Note diterbitkan & stok Gudang Utama dikurangi ${data.qty} ${item.unit}!`
      );
    },
    [entity.inventory, showToast, updateCurrentEntity]
  );

  // Inventory actions
  const setHppMethod = useCallback(
    (method: 'Moving Average' | 'FIFO') => {
      updateCurrentEntity((ent) => ({ ...ent, hppMethod: method }));
      showToast('Metode HPP diubah ke ' + method);
    },
    [showToast, updateCurrentEntity]
  );

  const setApprovalThreshold = useCallback(
    (val: number) => {
      updateCurrentEntity((ent) => ({ ...ent, approvalThreshold: val }));
      showToast('Limit persetujuan diperbarui');
    },
    [showToast, updateCurrentEntity]
  );

  const submitStockIn = useCallback(
    (data: {
      skuId: string;
      wh: string;
      qty: number;
      unitCost: number;
      discount: number;
      freight: number;
      source: 'AP' | 'CASH' | 'MODAL';
      terms: string;
      updateHpp: boolean;
      supSelectVal: string;
      supCode: string;
      supName: string;
      supPic: string;
      supPhone: string;
      sjNo: string;
      dateStr: string;
      batchStr: string;
      saveNewSup: boolean;
    }) => {
      const item = entity.inventory.find((i) => i.id === data.skuId);
      if (!item) return;

      const netTotal = Math.max(0, data.qty * data.unitCost - data.discount + data.freight);
      const effectiveUnitCost = data.qty > 0 ? Math.round(netTotal / data.qty) : data.unitCost;

      updateCurrentEntity((ent) => {
        let nextSuppliers = ent.suppliers;
        if (data.supSelectVal === 'NEW') {
          if (data.saveNewSup) {
            nextSuppliers = [
              {
                id: 'sup-' + Date.now(),
                code: data.supCode,
                name: data.supName,
                category: 'Barang Jadi',
                priority: 'Utama',
                pic: data.supPic,
                phone: data.supPhone,
                terms: data.terms,
                activeDebt: data.source === 'AP' ? netTotal : 0,
                overdueDebt: 0,
                agingBucket: 'Belum Jatuh Tempo',
                rating: 4.8,
                unitPrice: effectiveUnitCost,
              },
              ...ent.suppliers,
            ];
          }
        } else {
          nextSuppliers = ent.suppliers.map((s) =>
            s.id === data.supSelectVal
              ? {
                  ...s,
                  code: data.supCode,
                  name: data.supName,
                  pic: data.supPic,
                  phone: data.supPhone,
                  activeDebt: data.source === 'AP' ? s.activeDebt + netTotal : s.activeDebt,
                }
              : s
          );
        }

        const nextInventory = ent.inventory.map((i) =>
          i.id === data.skuId
            ? {
                ...i,
                buyPrice: data.updateHpp ? effectiveUnitCost : i.buyPrice,
                stocks: { ...i.stocks, [data.wh]: (i.stocks[data.wh] || 0) + data.qty },
              }
            : i
        );

        const nextMovements = [
          {
            time: `${data.dateStr} ${new Date().toTimeString().slice(0, 5)}`,
            sku: item.sku,
            name: item.name,
            wh: data.wh,
            type: 'IN_STOCK',
            qty: data.qty,
            unitCost: effectiveUnitCost,
            totalVal: netTotal,
            ref: data.sjNo,
            supplierName: data.supName,
            supplierCode: data.supCode,
            supplierPhone: data.supPhone,
            batch: data.batchStr,
          },
          ...ent.stockMovements,
        ];

        let nextTxs = ent.transactions;
        if (netTotal > 0) {
          const invAcc = ent.accounts.find((a) => a.code === '1-1301') || ent.accounts[0];
          const creditAcc =
            data.source === 'AP'
              ? ent.accounts.find((a) => a.code === '2-1001') || ent.accounts[0]
              : data.source === 'CASH'
              ? ent.accounts.find((a) => a.isCash) || ent.accounts[0]
              : ent.accounts.find((a) => a.cat === 'Modal') || ent.accounts[0];
          nextTxs = [
            ...ent.transactions,
            {
              id: `JRN-STK-${ent.transactions.length + 1}`,
              date: data.dateStr,
              branch: branch === 'ALL' ? 'HQ' : branch,
              type: 'pembelian',
              note: `Stok Masuk +${data.qty} ${item.unit} ${item.name} dari ${data.supName} (${data.supCode}) • Ref ${data.sjNo}`,
              reconciled: false,
              status: 'POSTED',
              user: 'Raka (Owner)',
              entries: [
                { accId: invAcc.id, debit: netTotal, credit: 0 },
                { accId: creditAcc.id, debit: 0, credit: netTotal },
              ],
            },
          ];
        }

        return {
          ...ent,
          suppliers: nextSuppliers,
          inventory: nextInventory,
          stockMovements: nextMovements,
          transactions: nextTxs,
          auditLogs: [
            {
              time: 'Baru saja',
              user: 'Raka (Owner)',
              action: `Stok Masuk +${data.qty} ${item.sku} di ${data.wh} dari ${data.supName} (${data.supCode})`,
              ip: '182.1.44.19',
            },
            ...ent.auditLogs,
          ],
        };
      });

      setStockInModal(null);
      showToast(`+${data.qty} ${item.unit} ${item.name} dari ${data.supName} (${data.supCode}) masuk ke ${data.wh}!`);
    },
    [branch, entity.inventory, showToast, updateCurrentEntity]
  );

  const createNewProduct = useCallback(
    (data: {
      name: string;
      unit: string;
      sku: string;
      barcode: string;
      buyPrice: number;
      retailPrice: number;
      wholesalePrice: number;
      minW: number;
      stUtama: number;
      stToko: number;
      stCabang: number;
    }) => {
      const totalInit = data.stUtama + data.stToko + data.stCabang;
      updateCurrentEntity((ent) => ({
        ...ent,
        inventory: [
          {
            id: 'sku-' + Date.now(),
            sku: data.sku,
            barcode: data.barcode,
            name: data.name,
            unit: data.unit,
            minStock: 15,
            buyPrice: data.buyPrice,
            retailPrice: data.retailPrice,
            wholesalePrice: data.wholesalePrice,
            min_wholesale_qty: data.minW,
            soldQty: 0,
            stocks: {
              'Gudang Utama': data.stUtama,
              'Toko Depan': data.stToko,
              'Gudang Cabang': data.stCabang,
            },
          },
          ...ent.inventory,
        ],
        stockMovements:
          totalInit !== 0
            ? [
                {
                  time: `${new Date().toISOString().split('T')[0]} ${new Date().toTimeString().slice(0, 5)}`,
                  sku: data.sku,
                  name: data.name,
                  wh: 'Semua Gudang',
                  type: 'INIT_SKU',
                  qty: totalInit,
                  unitCost: data.buyPrice,
                  totalVal: totalInit * data.buyPrice,
                  ref: 'MASTER-BARU',
                  supplierName: 'Saldo Awal Produk Baru',
                  supplierCode: '-',
                  supplierPhone: '-',
                  batch: '-',
                },
                ...ent.stockMovements,
              ]
            : ent.stockMovements,
        auditLogs: [
          { time: 'Baru saja', user: 'Raka (Owner)', action: `Menambah barang baru ${data.sku} — ${data.name}`, ip: '182.1.44.19' },
          ...ent.auditLogs,
        ],
      }));
      setNewProductOpen(false);
      showToast(`Barang baru "${data.name}" (${data.sku}) berhasil ditambahkan!`);
    },
    [showToast, updateCurrentEntity]
  );

  const transferStock = useCallback(
    (skuId: string, from: string, to: string, qty: number) => {
      const item = entity.inventory.find((i) => i.id === skuId);
      if (!item || from === to) {
        showToast('Gudang asal dan tujuan tidak boleh sama.', 'error');
        return false;
      }
      updateCurrentEntity((ent) => ({
        ...ent,
        inventory: ent.inventory.map((i) =>
          i.id === skuId
            ? {
                ...i,
                stocks: {
                  ...i.stocks,
                  [from]: (i.stocks[from] || 0) - qty,
                  [to]: (i.stocks[to] || 0) + qty,
                },
              }
            : i
        ),
        stockMovements: [
          {
            time: `${new Date().toISOString().split('T')[0]} ${new Date().toTimeString().slice(0, 5)}`,
            sku: item.sku,
            name: item.name,
            wh: `${from} → ${to}`,
            type: 'TRANSFER',
            qty,
            unitCost: item.buyPrice,
            totalVal: qty * item.buyPrice,
            ref: 'TRF-GUDANG',
            supplierName: 'Internal Gudang',
            supplierCode: '-',
            supplierPhone: '-',
            batch: '-',
          },
          ...ent.stockMovements,
        ],
      }));
      showToast(`Transfer ${qty} ${item.unit} ${item.name} dari ${from} ke ${to} berhasil!`);
      return true;
    },
    [entity.inventory, showToast, updateCurrentEntity]
  );

  const submitOpname = useCallback(
    (
      opWh: string,
      items: { id: string; phys: number; newCost: number; newRetail: number; newWhole: number }[]
    ) => {
      let totalDiffVal = 0;
      let priceUpdatedCount = 0;

      updateCurrentEntity((ent) => {
        const nextMoves = [...ent.stockMovements];
        const nextInv = ent.inventory.map((it) => {
          const row = items.find((x) => x.id === it.id);
          if (!row) return it;
          const sys = it.stocks[opWh] ?? 0;
          const oldCost = it.buyPrice;
          const diffVal = row.phys * row.newCost - sys * oldCost;
          const diffQty = row.phys - sys;
          totalDiffVal += diffVal;

          if (it.buyPrice !== row.newCost || it.retailPrice !== row.newRetail || it.wholesalePrice !== row.newWhole) {
            priceUpdatedCount++;
          }

          if (diffQty !== 0 || diffVal !== 0) {
            nextMoves.unshift({
              time: `${new Date().toISOString().split('T')[0]} ${new Date().toTimeString().slice(0, 5)}`,
              sku: it.sku,
              name: it.name,
              wh: opWh,
              type: 'OPNAME',
              qty: diffQty,
              unitCost: row.newCost,
              totalVal: Math.abs(diffVal),
              ref: 'OPNAME-ADJUST',
              supplierName: 'Stok Opname (Pemilik/Akuntan)',
              supplierCode: '-',
              supplierPhone: '-',
              batch: '-',
            });
          }

          return {
            ...it,
            buyPrice: row.newCost,
            retailPrice: row.newRetail,
            wholesalePrice: row.newWhole,
            stocks: { ...it.stocks, [opWh]: row.phys },
          };
        });

        let nextTxs = ent.transactions;
        if (totalDiffVal !== 0) {
          const invAcc = ent.accounts.find((a) => a.code === '1-1301') || ent.accounts[0];
          const opexAcc = ent.accounts.find((a) => a.cat === 'Beban') || ent.accounts[0];
          const revAcc = ent.accounts.find((a) => a.cat === 'Pendapatan') || ent.accounts[0];
          nextTxs = [
            ...ent.transactions,
            {
              id: `JRN-OPN-${ent.transactions.length + 1}`,
              date: new Date().toISOString().split('T')[0],
              branch: 'HQ',
              type: 'penyesuaian',
              note: `Jurnal Stok Opname & Revaluasi Harga (${opWh})`,
              reconciled: true,
              status: 'POSTED',
              user: 'Raka (Owner / Akuntan)',
              entries:
                totalDiffVal > 0
                  ? [
                      { accId: invAcc.id, debit: totalDiffVal, credit: 0 },
                      { accId: revAcc.id, debit: 0, credit: totalDiffVal },
                    ]
                  : [
                      { accId: opexAcc.id, debit: Math.abs(totalDiffVal), credit: 0 },
                      { accId: invAcc.id, debit: 0, credit: Math.abs(totalDiffVal) },
                    ],
            },
          ];
        }

        return {
          ...ent,
          inventory: nextInv,
          stockMovements: nextMoves,
          transactions: nextTxs,
          auditLogs: [
            {
              time: 'Baru saja',
              user: 'Raka (Owner)',
              action: `Stok Opname & Update Harga (${opWh}) — ${priceUpdatedCount} SKU diperbarui`,
              ip: '182.1.44.19',
            },
            ...ent.auditLogs,
          ],
        };
      });

      showToast(`Stok Opname (${opWh}) & ${priceUpdatedCount} penyesuaian harga berhasil disimpan!`);
    },
    [showToast, updateCurrentEntity]
  );

  // POS actions
  const addToPosCart = useCallback((skuId: string) => {
    setPosCart((prev) => {
      const idx = prev.findIndex((c) => c.skuId === skuId);
      if (idx === -1) return [...prev, { skuId, qty: 1 }];
      return prev.map((c, i) => (i === idx ? { ...c, qty: c.qty + 1 } : c));
    });
  }, []);

  const updatePosQty = useCallback((skuId: string, delta: number) => {
    setPosCart((prev) =>
      prev
        .map((c) => (c.skuId === skuId ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  }, []);

  const setPosQtyDirect = useCallback((skuId: string, rawVal: string) => {
    const parsed = parseInt(rawVal, 10);
    setPosCart((prev) => {
      if (isNaN(parsed) || parsed <= 0) return prev.filter((c) => c.skuId !== skuId);
      return prev.map((c) => (c.skuId === skuId ? { ...c, qty: parsed } : c));
    });
  }, []);

  const scanBarcodePos = useCallback(
    (code: string) => {
      const q = (code || '').trim().toLowerCase();
      if (!q) return;
      const item = entity.inventory.find((i) => i.barcode.toLowerCase() === q || i.sku.toLowerCase() === q);
      if (!item) {
        showToast(`Barcode/SKU "${code}" tidak ditemukan.`, 'error');
        return;
      }
      addToPosCart(item.id);
      showToast(`Scan berhasil: ${item.name}`);
    },
    [addToPosCart, entity.inventory, showToast]
  );

  const checkoutPOS = useCallback(() => {
    if (!posCart.length) return;
    let subtotal = 0;
    let totalQty = 0;
    let totalCogs = 0;
    const minusNotes: string[] = [];

    const lines = posCart
      .map((c) => {
        const item = entity.inventory.find((i) => i.id === c.skuId);
        if (!item) return null;
        const isWholesale = c.qty >= item.min_wholesale_qty;
        const unitPrice = isWholesale ? item.wholesalePrice : item.retailPrice;
        subtotal += unitPrice * c.qty;
        totalQty += c.qty;
        totalCogs += item.buyPrice * c.qty;
        const newBal = (item.stocks[posWarehouse] || 0) - c.qty;
        if (newBal < 0) minusNotes.push(`${item.sku}: ${newBal}`);
        return { item, qty: c.qty, isWholesale, unitPrice };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    if (!lines.length) return;

    const cashAcc =
      posPaymentMethod === 'TUNAI'
        ? entity.accounts.find((a) => a.channel === 'Tunai') || entity.accounts[0]
        : posPaymentMethod === 'QRIS'
        ? entity.accounts.find((a) => a.channel === 'E-Wallet') || entity.accounts[0]
        : entity.accounts.find((a) => a.channel === 'Bank') || entity.accounts[0];
    const revAcc = entity.accounts.find((a) => a.cat === 'Pendapatan') || entity.accounts[0];
    const cogsAcc = entity.accounts.find((a) => a.code === '5-1001') || entity.accounts.find((a) => a.cat === 'Beban') || entity.accounts[0];
    const invAcc = entity.accounts.find((a) => a.code === '1-1301') || entity.accounts[0];

    const posInvId = `POS-${Math.floor(10000 + Math.random() * 90000)}`;
    const nowTime = `${new Date().toISOString().split('T')[0]} ${new Date().toTimeString().slice(0, 5)}`;

    updateCurrentEntity((ent) => ({
      ...ent,
      inventory: ent.inventory.map((it) => {
        const l = lines.find((x) => x.item.id === it.id);
        if (!l) return it;
        return {
          ...it,
          soldQty: (it.soldQty || 0) + l.qty,
          stocks: { ...it.stocks, [posWarehouse]: (it.stocks[posWarehouse] || 0) - l.qty },
        };
      }),
      stockMovements: [
        ...lines.map((l) => ({
          time: nowTime,
          sku: l.item.sku,
          name: l.item.name,
          wh: posWarehouse,
          type: 'OUT_POS',
          qty: -l.qty,
          unitCost: l.item.buyPrice,
          totalVal: l.item.buyPrice * l.qty,
          ref: 'POS-CHECKOUT',
          supplierName: 'Walk-in Kasir POS',
          supplierCode: '-',
          supplierPhone: '-',
          batch: '-',
        })),
        ...ent.stockMovements,
      ],
      transactions: [
        ...ent.transactions,
        {
          id: `JRN-${posInvId}`,
          date: new Date().toISOString().split('T')[0],
          branch: branch === 'ALL' ? 'HQ' : branch,
          type: 'pemasukan',
          note: `Penjualan POS (${posPaymentMethod}) • ${posWarehouse}`,
          reconciled: true,
          status: 'POSTED',
          user: 'Kasir POS',
          entries: [
            { accId: cashAcc.id, debit: subtotal, credit: 0 },
            { accId: revAcc.id, debit: 0, credit: subtotal },
            { accId: cogsAcc.id, debit: totalCogs, credit: 0 },
            { accId: invAcc.id, debit: 0, credit: totalCogs },
          ],
        },
      ],
      salesDocs: [
        {
          id: posInvId,
          stage: 'INVOICE',
          customer: 'Pelanggan Walk-in POS',
          pic: 'Walk-in',
          phone: '628120000000',
          scale: lines.some((x) => x.isWholesale) ? 'Grosir' : 'Eceran',
          qty: totalQty,
          date: new Date().toISOString().split('T')[0],
          dueDays: 0,
          total: subtotal,
          paid: subtotal,
          courier: posWarehouse,
          resi: posPaymentMethod,
          qrisLink: 'LUNAS',
          items: lines.map((l) => ({ name: l.item.name, qty: l.qty, price: l.unitPrice })),
        },
        ...ent.salesDocs,
      ],
    }));

    setPosCart([]);
    openPrintPreview(posInvId, 'THERMAL');
    if (minusNotes.length > 0) {
      showToast(`Transaksi POS ${posInvId} berhasil! Perhatian stok minus: ${minusNotes.join(', ')}`);
    } else {
      showToast(`Transaksi POS ${posInvId} berhasil & stok otomatis dipotong!`);
    }
  }, [branch, entity.accounts, entity.inventory, openPrintPreview, posCart, posPaymentMethod, posWarehouse, showToast, updateCurrentEntity]);

  // Fixed Assets
  const runMonthlyDepreciation = useCallback(() => {
    let totalDep = 0;
    entity.assets.forEach((a) => {
      totalDep += Math.round(a.acqCost / a.months);
    });
    const depExp = entity.accounts.find((a) => a.code === '5-2005') || entity.accounts.find((a) => a.cat === 'Beban') || entity.accounts[0];
    const accumAcc = entity.accounts.find((a) => a.code === '1-2109') || entity.accounts[0];

    updateCurrentEntity((ent) => ({
      ...ent,
      assets: ent.assets.map((a) => ({
        ...a,
        accumDep: a.accumDep + Math.round(a.acqCost / a.months),
      })),
      transactions: [
        ...ent.transactions,
        {
          id: `JRN-DEP-${ent.transactions.length + 1}`,
          date: new Date().toISOString().split('T')[0],
          branch: 'HQ',
          type: 'pengeluaran',
          note: 'Penyusutan Aset Tetap Bulanan Otomatis',
          reconciled: true,
          status: 'POSTED',
          user: 'Sistem Aset Tetap',
          entries: [
            { accId: depExp.id, debit: totalDep, credit: 0 },
            { accId: accumAcc.id, debit: 0, credit: totalDep },
          ],
        },
      ],
    }));
    setDepDoneThisMonth(true);
    showToast(`Penyusutan bulanan ${fmtMoney(totalDep, currency)} diposting!`);
  }, [currency, entity.accounts, entity.assets, showToast, updateCurrentEntity]);

  const disposeAsset = useCallback(
    (assetId: string, salePrice: number) => {
      const ast = entity.assets.find((a) => a.id === assetId);
      if (!ast) return;
      const nbv = Math.max(0, ast.acqCost - ast.accumDep);
      const gainLoss = salePrice - nbv;
      const cashAcc = entity.accounts.find((a) => a.isCash) || entity.accounts[0];
      const revAcc = entity.accounts.find((a) => a.cat === 'Pendapatan') || entity.accounts[0];

      updateCurrentEntity((ent) => ({
        ...ent,
        assets: ent.assets.filter((a) => a.id !== assetId),
        transactions:
          salePrice > 0
            ? [
                ...ent.transactions,
                {
                  id: `JRN-DISP-${ent.transactions.length + 1}`,
                  date: new Date().toISOString().split('T')[0],
                  branch: 'HQ',
                  type: 'pemasukan',
                  note: `Pelepasan Aset ${ast.name} (${gainLoss >= 0 ? 'Laba ' : 'Rugi '}${fmtMoney(Math.abs(gainLoss), currency)})`,
                  reconciled: true,
                  status: 'POSTED',
                  user: 'Sinta (Akuntan)',
                  entries: [
                    { accId: cashAcc.id, debit: salePrice, credit: 0 },
                    { accId: revAcc.id, debit: 0, credit: salePrice },
                  ],
                },
              ]
            : ent.transactions,
        auditLogs: [
          {
            time: 'Baru saja',
            user: 'Raka (Owner)',
            action: `Pelepasan aset ${ast.name} senilai ${fmtMoney(salePrice, currency)}`,
            ip: '182.1.44.19',
          },
          ...ent.auditLogs,
        ],
      }));
      showToast(`Aset dilepas (${gainLoss >= 0 ? 'Laba Disposal +' : 'Rugi Disposal '}${fmtMoney(gainLoss, currency)})!`);
    },
    [currency, entity.accounts, entity.assets, showToast, updateCurrentEntity]
  );

  // Manufacturing
  const executeWorkOrder = useCallback(
    (bomId: string, batch: number) => {
      const bom = entity.manufacturing.boms.find((b) => b.id === bomId);
      if (!bom) return;
      const unitCogs = bom.materials.reduce((s, m) => s + m.qty * m.cost, 0) + bom.overhead;
      const totalCogs = unitCogs * batch;
      const woId = `WO-2026-${10 + entity.manufacturing.workOrders.length}`;

      updateCurrentEntity((ent) => ({
        ...ent,
        inventory: ent.inventory.map((it) => {
          const mat = bom.materials.find((m) => m.skuId === it.id);
          let qtyDelta = 0;
          if (mat) qtyDelta -= mat.qty * batch;
          if (it.id === bom.outputSkuId) qtyDelta += batch;
          if (qtyDelta === 0) return it;
          return {
            ...it,
            stocks: { ...it.stocks, 'Gudang Utama': (it.stocks['Gudang Utama'] || 0) + qtyDelta },
          };
        }),
        manufacturing: {
          ...ent.manufacturing,
          workOrders: [
            {
              id: woId,
              bom: bom.name,
              batch,
              totalCogs,
              date: new Date().toISOString().split('T')[0],
              status: 'SELESAI',
            },
            ...ent.manufacturing.workOrders,
          ],
        },
      }));
      showToast(`Work Order ${woId} (${batch} batch) selesai & stok bahan terpotong!`);
    },
    [entity.manufacturing, showToast, updateCurrentEntity]
  );

  // Team, Integrasi, Keamanan
  const updateTeamRole = useCallback(
    (idx: number, role: string) => {
      updateCurrentEntity((ent) => ({
        ...ent,
        team: ent.team.map((u, i) => (i === idx ? { ...u, role } : u)),
      }));
      showToast('Peran diperbarui ke ' + role);
    },
    [showToast, updateCurrentEntity]
  );

  const executeBulkImport = useCallback(
    (importType: 'produk' | 'pelanggan' | 'supplier') => {
      updateCurrentEntity((ent) => {
        let nextInv = ent.inventory;
        let nextSup = ent.suppliers;
        if (importType === 'produk') {
          nextInv = [
            ...ent.inventory,
            { id: 'sku-' + Date.now() + '1', sku: 'SKU-NEW-01', barcode: '899550110011', name: 'Gula Pasir Kristal 1kg', unit: 'Pack', minStock: 20, buyPrice: 14500, retailPrice: 17500, wholesalePrice: 16200, min_wholesale_qty: 10, soldQty: 0, stocks: { 'Gudang Utama': 100, 'Toko Depan': 30, 'Gudang Cabang': 40 } },
            { id: 'sku-' + Date.now() + '2', sku: 'SKU-NEW-02', barcode: '899550110022', name: 'Teh Tubruk Melati 200gr', unit: 'Pcs', minStock: 20, buyPrice: 8200, retailPrice: 11000, wholesalePrice: 9800, min_wholesale_qty: 12, soldQty: 0, stocks: { 'Gudang Utama': 80, 'Toko Depan': 25, 'Gudang Cabang': 30 } },
          ];
        } else if (importType === 'supplier') {
          nextSup = [
            ...ent.suppliers,
            { id: 'sup-' + Date.now(), code: `SUP-${String(ent.suppliers.length + 1).padStart(3, '0')}`, name: 'PT Sinar Pangan Jaya', category: 'Bahan Baku', priority: 'Utama', pic: 'Hendra', phone: '6281200011122', terms: 'Tempo 30 Hari', activeDebt: 0, overdueDebt: 0, agingBucket: 'Belum Jatuh Tempo', rating: 4.8, unitPrice: 14500 },
          ];
        }
        return {
          ...ent,
          inventory: nextInv,
          suppliers: nextSup,
          auditLogs: [
            { time: 'Baru saja', user: 'Raka (Owner)', action: `Bulk CSV Import (${importType})`, ip: '182.1.44.19' },
            ...ent.auditLogs,
          ],
        };
      });
      showToast(`Impor massal ${importType} berhasil ditambahkan!`);
    },
    [showToast, updateCurrentEntity]
  );

  const importMarketplaceSettlement = useCallback(() => {
    const cashAcc = entity.accounts.find((a) => a.isCash) || entity.accounts[0];
    const revAcc = entity.accounts.find((a) => a.cat === 'Pendapatan') || entity.accounts[0];
    updateCurrentEntity((ent) => ({
      ...ent,
      transactions: [
        ...ent.transactions,
        {
          id: `JRN-MKT-${ent.transactions.length + 1}`,
          date: new Date().toISOString().split('T')[0],
          branch: 'JKT',
          type: 'pemasukan',
          note: 'Impor CSV Settlement Shopee & Tokopedia',
          reconciled: true,
          status: 'POSTED',
          user: 'Marketplace Sync',
          entries: [
            { accId: cashAcc.id, debit: 12400000, credit: 0 },
            { accId: revAcc.id, debit: 0, credit: 12400000 },
          ],
        },
      ],
    }));
    showToast('Settlement Marketplace Rp 12.400.000 berhasil diposting!');
  }, [entity.accounts, showToast, updateCurrentEntity]);

  const setPwaOfflineMode = useCallback(
    (v: boolean) => {
      setPwaOfflineModeState(v);
      showToast(v ? 'Simulasi Offline IndexedDB aktif' : 'Koneksi Online & Sync');
    },
    [showToast]
  );

  const triggerReplicationSync = useCallback(() => {
    const lag = Math.floor(85 + Math.random() * 65);
    setReplication((prev) => {
      const nextRows = prev.syncedRows + 12;
      showToast(`Replica tersinkron (${lag}ms, ${nextRows} baris)`);
      return {
        ...prev,
        lagMs: lag,
        syncedRows: nextRows,
        lastSync: new Date().toLocaleTimeString('id-ID') + ' WIB',
      };
    });
    addAuditLog(`Sinkronisasi Replica Supabase -> Neon.tech (${lag}ms)`);
  }, [addAuditLog, showToast]);

  return (
    <ErpContext.Provider
      value={{
        entities,
        entityId,
        entity,
        branch,
        currency,
        bgMode,
        sidebarCollapsed,
        dashboardTreeOpen,
        openTabs,
        pathname,
        posCart,
        posPaymentMethod,
        posWarehouse,
        depDoneThisMonth,
        pwaOfflineMode,
        replication,
        toast,
        searchOpen,
        setSearchOpen,
        newEntityOpen,
        setNewEntityOpen,
        txModalMode,
        openTxModal,
        closeTxModal,
        jrnDetailId,
        setJrnDetailId,
        newAccountOpen,
        setNewAccountOpen,
        newQuoteOpen,
        setNewQuoteOpen,
        newPoOpen,
        setNewPoOpen,
        waModal,
        openWaModal,
        closeWaModal,
        printModal,
        openPrintPreview,
        setPrintFormat,
        closePrintModal,
        returnModalKind,
        setReturnModalKind,
        barcodeSkuId,
        setBarcodeSkuId,
        stockInModal,
        openStockInModal,
        closeStockInModal,
        newProductOpen,
        setNewProductOpen,
        fmt,
        fmtCompact,
        showToast,
        addAuditLog,
        navigate,
        closeTab,
        closeOtherTabs,
        toggleSidebarCollapse,
        toggleDashboardTree,
        setBranch,
        setCurrency,
        switchEntity,
        cycleBgMode,
        toggleOptionalModule,
        createEntity,
        getFilteredTxs,
        getAccBalance,
        getMetrics,
        submitTransaction,
        approveTransaction,
        voidTransaction,
        createCashAccount,
        toggleReconcile,
        createQuotation,
        convertSalesStage,
        markInvoicePaid,
        createPO,
        convertPurchaseStage,
        payBill,
        submitReturn,
        setHppMethod,
        setApprovalThreshold,
        submitStockIn,
        createNewProduct,
        transferStock,
        submitOpname,
        setPosPaymentMethod,
        setPosWarehouse,
        addToPosCart,
        updatePosQty,
        setPosQtyDirect,
        scanBarcodePos,
        checkoutPOS,
        runMonthlyDepreciation,
        disposeAsset,
        executeWorkOrder,
        updateTeamRole,
        executeBulkImport,
        importMarketplaceSettlement,
        setPwaOfflineMode,
        triggerReplicationSync,
      }}
    >
      {children}
    </ErpContext.Provider>
  );
}

export function useErp() {
  const ctx = useContext(ErpContext);
  if (!ctx) throw new Error('useErp must be used inside ErpProvider');
  return ctx;
}
