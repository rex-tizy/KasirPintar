export type IconKey =
  | 'dash'
  | 'pie'
  | 'truck'
  | 'wallet'
  | 'chart'
  | 'boxes'
  | 'book'
  | 'sales'
  | 'bag'
  | 'pos'
  | 'coa'
  | 'asset'
  | 'factory'
  | 'project'
  | 'users'
  | 'plug'
  | 'shield';

export interface RouteMeta {
  path: string;
  label: string;
  icon: IconKey;
  badge?: string;
}

export const DASHBOARD_BRANCHES: {
  id: string;
  path: string;
  short: string;
  label: string;
  icon: IconKey;
  badge?: string;
}[] = [
  { id: 'dashboard', path: '/', short: 'Dashboard Eksekutif', label: 'Dashboard Eksekutif', icon: 'pie', badge: '/' },
  { id: 'supplier', path: '/supplier', short: 'Dashboard Supplier', label: 'Dashboard Supplier', icon: 'truck', badge: '/supplier' },
  { id: 'kasbank', path: '/kas-bank', short: 'Kas & Bank Realtime', label: 'Kas & Bank Realtime', icon: 'wallet', badge: '/kas-bank' },
  { id: 'analitik', path: '/analitik', short: 'Analitik Margin & Aging', label: 'Analitik Margin & Aging', icon: 'chart', badge: '/analitik' },
];

export interface NavItem {
  id: string;
  path?: string;
  label: string;
  icon: IconKey;
  badge?: string;
  optionalKey?: 'manufaktur' | 'proyek';
  isTreeParent?: boolean;
  children?: typeof DASHBOARD_BRANCHES;
}

export const NAV_GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: '1. UTAMA',
    items: [
      { id: 'dashboard-root', label: 'Dashboard', icon: 'dash', isTreeParent: true, children: DASHBOARD_BRANCHES },
    ],
  },
  {
    title: '2. OPERASIONAL BISNIS',
    items: [
      { id: 'transaksi', path: '/transaksi', label: 'Jurnal & Transaksi', icon: 'book' },
      { id: 'penjualan', path: '/penjualan', label: 'Penjualan & Piutang', icon: 'sales' },
      { id: 'pembelian', path: '/pembelian', label: 'Pembelian & Tagihan', icon: 'bag' },
      { id: 'persediaan', path: '/persediaan', label: 'Persediaan & Gudang', icon: 'boxes' },
      { id: 'pos', path: '/pos', label: 'Kasir Web / POS', icon: 'pos', badge: '/pos' },
    ],
  },
  {
    title: '3. AKUNTANSI & MODUL',
    items: [
      { id: 'akun', path: '/akun', label: 'Daftar Akun (COA)', icon: 'coa' },
      { id: 'aset', path: '/aset-tetap', label: 'Aset Tetap', icon: 'asset' },
      { id: 'manufaktur', path: '/manufaktur', label: 'Manufaktur (BOM)', icon: 'factory', optionalKey: 'manufaktur' },
      { id: 'proyek', path: '/proyek', label: 'Proyek Kontraktor', icon: 'project', optionalKey: 'proyek' },
    ],
  },
  {
    title: '4. PENGATURAN & EKOSISTEM',
    items: [
      { id: 'tim', path: '/tim', label: 'Tim & RBAC', icon: 'users' },
      { id: 'integrasi', path: '/integrasi', label: 'Integrasi & Pajak', icon: 'plug' },
      { id: 'keamanan', path: '/keamanan', label: 'Keamanan & Replika', icon: 'shield' },
    ],
  },
];

export const ROUTE_META: Record<string, RouteMeta> = {
  '/': { path: '/', label: 'Dashboard Eksekutif', icon: 'pie' },
  '/supplier': { path: '/supplier', label: 'Dashboard Supplier', icon: 'truck' },
  '/kas-bank': { path: '/kas-bank', label: 'Kas & Bank Realtime', icon: 'wallet' },
  '/analitik': { path: '/analitik', label: 'Analitik Margin & Aging', icon: 'chart' },
  '/transaksi': { path: '/transaksi', label: 'Jurnal & Transaksi', icon: 'book' },
  '/penjualan': { path: '/penjualan', label: 'Penjualan & Piutang', icon: 'sales' },
  '/pembelian': { path: '/pembelian', label: 'Pembelian & Tagihan', icon: 'bag' },
  '/persediaan': { path: '/persediaan', label: 'Persediaan & Gudang', icon: 'boxes' },
  '/pos': { path: '/pos', label: 'Kasir Web / POS', icon: 'pos' },
  '/akun': { path: '/akun', label: 'Daftar Akun (COA)', icon: 'coa' },
  '/aset-tetap': { path: '/aset-tetap', label: 'Aset Tetap', icon: 'asset' },
  '/manufaktur': { path: '/manufaktur', label: 'Manufaktur (BOM)', icon: 'factory' },
  '/proyek': { path: '/proyek', label: 'Proyek Kontraktor', icon: 'project' },
  '/tim': { path: '/tim', label: 'Tim & RBAC', icon: 'users' },
  '/integrasi': { path: '/integrasi', label: 'Integrasi & Pajak', icon: 'plug' },
  '/keamanan': { path: '/keamanan', label: 'Keamanan & Replika', icon: 'shield' },
};
