import { Entity, ReplicationInfo } from './types';

export const INITIAL_REPLICATION: ReplicationInfo = {
  primary: 'Supabase PostgreSQL (Singapore)',
  secondary: 'Neon.tech PostgreSQL Replica',
  lagMs: 140,
  lastSync: '2026-12-07 18:00:00 WIB',
  syncedRows: 14820,
  status: 'HEALTHY',
};

export const INITIAL_ENTITIES: Entity[] = [
  {
    id: 'ent-maju',
    name: 'UD Maju Jaya',
    type: 'Dagang, Retail & Produksi',
    address: 'Jl. Raya Industri No. 88, Jakarta Barat',
    npwp: '02.418.992.1-034.000',
    hppMethod: 'Moving Average',
    approvalThreshold: 5000000,
    modules: { manufaktur: true, proyek: true },
    tax: { ppnRate: 11, pphUmkm: true },
    security: { twoFA: true, aes256: true },
    cashflowMonthly: [
      { m: 'Jul', inVal: 145000000, outVal: 96000000 },
      { m: 'Agu', inVal: 162000000, outVal: 105000000 },
      { m: 'Sep', inVal: 154000000, outVal: 102000000 },
      { m: 'Okt', inVal: 181000000, outVal: 114000000 },
      { m: 'Nov', inVal: 198000000, outVal: 121000000 },
      { m: 'Des', inVal: 224000000, outVal: 129000000 },
    ],
    accounts: [
      { id: 'acc-kas', code: '1-1001', name: 'Kas Tunai Toko', cat: 'Aset', normal: 'Debit', isCash: true, channel: 'Tunai', no: 'Laci POS-01' },
      { id: 'acc-bca', code: '1-1002', name: 'Bank BCA Bisnis', cat: 'Aset', normal: 'Debit', isCash: true, channel: 'Bank', no: '5210-8819-01' },
      { id: 'acc-mdr', code: '1-1003', name: 'Bank Mandiri Bisnis', cat: 'Aset', normal: 'Debit', isCash: true, channel: 'Bank', no: '1092-4401-88' },
      { id: 'acc-qris', code: '1-1004', name: 'QRIS / E-Wallet Settlement', cat: 'Aset', normal: 'Debit', isCash: true, channel: 'E-Wallet', no: 'NMID-88210' },
      { id: 'acc-ar', code: '1-1201', name: 'Piutang Usaha (AR)', cat: 'Aset', normal: 'Debit', isCash: false },
      { id: 'acc-inv', code: '1-1301', name: 'Persediaan Barang', cat: 'Aset', normal: 'Debit', isCash: false },
      { id: 'acc-ast', code: '1-2101', name: 'Aset Tetap', cat: 'Aset', normal: 'Debit', isCash: false },
      { id: 'acc-dep', code: '1-2109', name: 'Akumulasi Penyusutan', cat: 'Aset', normal: 'Kredit', isCash: false },
      { id: 'acc-ap', code: '2-1001', name: 'Hutang Usaha Supplier (AP)', cat: 'Kewajiban', normal: 'Kredit', isCash: false },
      { id: 'acc-cap', code: '3-1001', name: 'Modal Disetor Pemilik', cat: 'Modal', normal: 'Kredit', isCash: false },
      { id: 'acc-rev', code: '4-1001', name: 'Penjualan Barang & POS', cat: 'Pendapatan', normal: 'Kredit', isCash: false },
      { id: 'acc-cogs', code: '5-1001', name: 'Harga Pokok Penjualan', cat: 'Beban', normal: 'Debit', isCash: false },
      { id: 'acc-opex', code: '5-2001', name: 'Beban Operasional & Logistik', cat: 'Beban', normal: 'Debit', isCash: false },
      { id: 'acc-depexp', code: '5-2005', name: 'Beban Penyusutan Aset', cat: 'Beban', normal: 'Debit', isCash: false },
    ],
    transactions: [
      {
        id: 'JRN-2026-001', date: '2026-12-01', branch: 'HQ', type: 'modal',
        note: 'Saldo Awal Multi-Rekening Usaha', reconciled: true, status: 'POSTED', user: 'Raka (Owner)',
        entries: [
          { accId: 'acc-bca', debit: 145000000, credit: 0 },
          { accId: 'acc-mdr', debit: 88000000, credit: 0 },
          { accId: 'acc-kas', debit: 18500000, credit: 0 },
          { accId: 'acc-qris', debit: 14250000, credit: 0 },
          { accId: 'acc-cap', debit: 0, credit: 265750000 },
        ],
      },
      {
        id: 'JRN-2026-002', date: '2026-12-03', branch: 'JKT', type: 'pemasukan',
        note: 'Pelunasan Invoice Grosir PT Berkah Niaga', reconciled: true, status: 'POSTED', user: 'Sinta (Akuntan)',
        entries: [
          { accId: 'acc-bca', debit: 24500000, credit: 0 },
          { accId: 'acc-rev', debit: 0, credit: 24500000 },
        ],
      },
      {
        id: 'JRN-2026-003', date: '2026-12-04', branch: 'SBY', type: 'pengeluaran',
        note: 'Pembelian Kemasan Kardus & Ongkir Ekspedisi', reconciled: false, status: 'POSTED', user: 'Deni (Kasir)',
        entries: [
          { accId: 'acc-opex', debit: 4200000, credit: 0 },
          { accId: 'acc-mdr', debit: 0, credit: 4200000 },
        ],
      },
      {
        id: 'JRN-2026-004', date: '2026-12-05', branch: 'HQ', type: 'transfer',
        note: 'Settlement QRIS / E-Wallet ke Bank BCA Bisnis', reconciled: true, status: 'POSTED', user: 'Raka (Owner)',
        entries: [
          { accId: 'acc-bca', debit: 6000000, credit: 0 },
          { accId: 'acc-qris', debit: 0, credit: 6000000 },
        ],
      },
      {
        id: 'JRN-2026-005', date: '2026-12-07', branch: 'JKT', type: 'pengeluaran',
        note: 'Pengadaan Rak Besi Gudang Baru (Di atas limit Rp 5 Jt)', reconciled: false, status: 'PENDING_APPROVAL', user: 'Bagus (Staff Gudang)',
        entries: [
          { accId: 'acc-opex', debit: 8750000, credit: 0 },
          { accId: 'acc-bca', debit: 0, credit: 8750000 },
        ],
      },
    ],
    salesDocs: [
      { id: 'SO-2026-101', stage: 'QUOTATION', customer: 'CV Cahaya Abadi', pic: 'Bpk. Gunawan', phone: '6281234567890', scale: 'Grosir', qty: 40, date: '2026-12-06', dueDays: 0, total: 14500000, paid: 0, courier: '-', resi: '-', qrisLink: 'https://pay.keuangan.online/qris/SO-101', items: [{ name: 'Beras Pandan Wangi 5kg', qty: 40, price: 68500 }] },
      { id: 'SO-2026-102', stage: 'DELIVERY', customer: 'Toko Sembako Jaya', pic: 'Ibu Ratna', phone: '6281398765432', scale: 'Grosir', qty: 25, date: '2026-12-05', dueDays: 0, total: 9800000, paid: 0, courier: 'JNE Trucking', resi: 'JTR882910442', qrisLink: 'https://pay.keuangan.online/qris/SO-102', items: [{ name: 'Minyak Goreng Sawit 2L', qty: 25, price: 34000 }] },
      { id: 'INV-2026-088', stage: 'INVOICE', customer: 'PT Nusantara Retail', pic: 'Kevin Tan', phone: '6281122334455', scale: 'Grosir', qty: 60, date: '2026-11-18', dueDays: 19, total: 22000000, paid: 10000000, courier: 'Armada Internal', resi: 'SJ-088-JKT', qrisLink: 'https://pay.keuangan.online/qris/INV-088', items: [{ name: 'Beras Pandan Wangi 5kg', qty: 60, price: 68500 }] },
      { id: 'INV-2026-089', stage: 'INVOICE', customer: 'Budi Santoso (Walk-in)', pic: 'Budi Santoso', phone: '6285611223344', scale: 'Eceran', qty: 3, date: '2026-12-06', dueDays: 0, total: 1250000, paid: 1250000, courier: 'Ambil di Toko', resi: 'POS-889', qrisLink: 'LUNAS', items: [{ name: 'Kopi Arabika Roasted 1kg', qty: 3, price: 155000 }] },
    ],
    purchaseDocs: [
      { id: 'PO-2026-041', stage: 'PO', supplier: 'PT Sumber Pangan Nusantara', date: '2026-12-06', total: 16200000, paid: 0, dueDate: '2026-12-25', warehouse: 'Gudang Utama' },
      { id: 'PO-2026-042', stage: 'RECEIVED', supplier: 'CV Kemasan Prima', date: '2026-12-04', total: 4800000, paid: 0, dueDate: '2026-12-18', warehouse: 'Gudang Cabang' },
      { id: 'BILL-2026-019', stage: 'BILL', supplier: 'PT Agro Makmur Sentosa', date: '2026-11-12', total: 12500000, paid: 5000000, dueDate: '2026-11-26', warehouse: 'Gudang Utama' },
    ],
    returns: [
      { id: 'CN-2026-001', kind: 'SALES', refId: 'INV-2026-088', party: 'PT Nusantara Retail', item: 'Beras Pandan Wangi 5kg', qty: 2, amount: 137000, reason: 'Karung sobek saat bongkar muat', date: '2026-12-05' },
    ],
    suppliers: [
      { id: 'sup-1', code: 'SUP-001', name: 'PT Sumber Pangan Nusantara', category: 'Bahan Baku', priority: 'Utama', pic: 'Hendra Wijaya', phone: '6281299887766', terms: 'Tempo 30 Hari', activeDebt: 16200000, overdueDebt: 0, agingBucket: 'Belum Jatuh Tempo', rating: 4.9, unitPrice: 61500 },
      { id: 'sup-2', code: 'SUP-002', name: 'PT Agro Makmur Sentosa', category: 'Barang Jadi', priority: 'Utama', pic: 'Rina Marlina', phone: '6281377665544', terms: 'Tempo 14 Hari', activeDebt: 7500000, overdueDebt: 2500000, agingBucket: '1–30 Hari', rating: 4.7, unitPrice: 62800 },
      { id: 'sup-3', code: 'SUP-003', name: 'CV Kemasan Prima', category: 'Kemasan', priority: 'Utama', pic: 'Andi Saputra', phone: '6285711223344', terms: 'Tempo 7 Hari', activeDebt: 4800000, overdueDebt: 0, agingBucket: 'Belum Jatuh Tempo', rating: 4.8, unitPrice: 4200 },
      { id: 'sup-4', code: 'SUP-004', name: 'PT Lintas Kilat Logistik', category: 'Ekspedisi', priority: 'Cadangan', pic: 'Dimas Pratama', phone: '6281900112233', terms: 'Tunai / Bulanan', activeDebt: 1950000, overdueDebt: 1950000, agingBucket: '31–60 Hari', rating: 4.5, unitPrice: 14000 },
    ],
    inventory: [
      { id: 'sku-1', sku: 'SKU-BRS-05', barcode: '899100210112', name: 'Beras Pandan Wangi 5kg', unit: 'Sak', minStock: 20, buyPrice: 61500, retailPrice: 74000, wholesalePrice: 68500, min_wholesale_qty: 10, soldQty: 340, stocks: { 'Gudang Utama': 120, 'Toko Depan': 35, 'Gudang Cabang': 60 } },
      { id: 'sku-2', sku: 'SKU-MYK-02', barcode: '899274190221', name: 'Minyak Goreng Sawit 2L', unit: 'Pouch', minStock: 30, buyPrice: 30500, retailPrice: 37500, wholesalePrice: 34000, min_wholesale_qty: 10, soldQty: 510, stocks: { 'Gudang Utama': 200, 'Toko Depan': 48, 'Gudang Cabang': 90 } },
      { id: 'sku-3', sku: 'SKU-KOP-01', barcode: '899388100334', name: 'Kopi Arabika Roasted 1kg', unit: 'Pack', minStock: 25, buyPrice: 115000, retailPrice: 155000, wholesalePrice: 138000, min_wholesale_qty: 5, soldQty: 145, stocks: { 'Gudang Utama': 12, 'Toko Depan': -1, 'Gudang Cabang': 4 } },
      { id: 'sku-4', sku: 'SKU-KMS-01', barcode: '899412000449', name: 'Kardus Packing Tebal 40x30', unit: 'Pcs', minStock: 100, buyPrice: 4200, retailPrice: 6500, wholesalePrice: 5200, min_wholesale_qty: 50, soldQty: 1200, stocks: { 'Gudang Utama': 500, 'Toko Depan': 80, 'Gudang Cabang': 220 } },
    ],
    stockMovements: [
      { time: '2026-12-06 14:22', sku: 'SKU-MYK-02', name: 'Minyak Goreng Sawit 2L', wh: 'Toko Depan', type: 'OUT_SALE', qty: -12, unitCost: 30500, totalVal: 366000, ref: 'POS-88210', supplierName: 'Walk-in Kasir POS', supplierCode: '-', supplierPhone: '-', batch: '-' },
      { time: '2026-12-05 10:15', sku: 'SKU-BRS-05', name: 'Beras Pandan Wangi 5kg', wh: 'Gudang Utama', type: 'IN_PURCHASE', qty: 100, unitCost: 61500, totalVal: 6150000, ref: 'SJ-SUP-2026-039', supplierName: 'PT Sumber Pangan Nusantara', supplierCode: 'SUP-001', supplierPhone: '6281299887766', batch: 'LOT-BRS-12A' },
    ],
    assets: [
      { id: 'AST-001', name: 'Mobil Box Daihatsu Gran Max', cat: 'Kendaraan', acqCost: 168000000, accumDep: 61600000, months: 60 },
      { id: 'AST-002', name: 'Mesin Roasting Kopi 15kg', cat: 'Mesin', acqCost: 72000000, accumDep: 15000000, months: 48 },
      { id: 'AST-003', name: 'Paket Kasir POS & Server Rak', cat: 'Inventaris', acqCost: 24000000, accumDep: 4000000, months: 36 },
    ],
    manufacturing: {
      boms: [
        {
          id: 'BOM-01', name: 'Paket Hampers Sembako & Kopi',
          outputSkuId: 'sku-3',
          materials: [
            { skuId: 'sku-1', name: 'Beras Pandan Wangi 5kg', qty: 1, cost: 61500 },
            { skuId: 'sku-2', name: 'Minyak Goreng Sawit 2L', qty: 1, cost: 30500 },
            { skuId: 'sku-4', name: 'Kardus Packing Tebal 40x30', qty: 1, cost: 4200 },
          ],
          overhead: 18800,
        },
      ],
      workOrders: [
        { id: 'WO-2026-09', bom: 'Paket Hampers Sembako & Kopi', batch: 10, totalCogs: 1150000, date: '2026-12-05', status: 'SELESAI' },
      ],
    },
    projects: [
      {
        id: 'PRJ-01', name: 'Renovasi & Fit-Out Ruko Cabang Bekasi', client: 'Ekspansi Cabang', contract: 185000000,
        items: [
          { pos: 'Material Bangunan & Rak Display', rab: 85000000, actual: 81200000 },
          { pos: 'Upah Tenaga Kerja & Tukang', rab: 45000000, actual: 48500000 },
          { pos: 'Sewa Alat & Perizinan Ruko', rab: 15000000, actual: 11200000 },
          { pos: 'Subkon Instalasi Listrik & AC', rab: 20000000, actual: 18500000 },
        ],
      },
    ],
    team: [
      { name: 'Raka Pratama', email: 'raka@majujaya.id', role: 'Owner', branch: 'Semua Cabang', twoFA: true },
      { name: 'Farhan Hakim', email: 'farhan@majujaya.id', role: 'Admin', branch: 'Semua Cabang', twoFA: true },
      { name: 'Sinta Maharani', email: 'sinta@majujaya.id', role: 'Akuntan', branch: 'Kantor Pusat (HQ)', twoFA: true },
      { name: 'Deni Kurniawan', email: 'deni@majujaya.id', role: 'Kasir', branch: 'Cabang Jakarta', twoFA: false },
      { name: 'Bagus Saputra', email: 'bagus@majujaya.id', role: 'Staff Gudang', branch: 'Cabang Surabaya', twoFA: false },
    ],
    auditLogs: [
      { time: 'Hari ini, 18:00 WIB', user: 'DB Replicator', action: 'Async Sync Supabase → Neon.tech Replica (140ms)', ip: '10.0.12.4' },
      { time: 'Hari ini, 13:45 WIB', user: 'Raka (Owner)', action: 'Login terverifikasi 2FA (TOTP) dari Jakarta', ip: '182.1.44.19' },
      { time: 'Hari ini, 11:20 WIB', user: 'Sinta (Akuntan)', action: 'Rekonsiliasi Bank BCA Bisnis #JRN-2026-002', ip: '103.44.12.8' },
    ],
  },
  {
    id: 'ent-kreatif',
    name: 'Jasa Kreatif Studio',
    type: 'Agensi Digital, Produksi & Konsultan',
    address: 'Jl. Senopati No. 42, Jakarta Selatan',
    npwp: '03.119.440.8-012.000',
    hppMethod: 'FIFO',
    approvalThreshold: 10000000,
    modules: { manufaktur: false, proyek: true },
    tax: { ppnRate: 11, pphUmkm: true },
    security: { twoFA: true, aes256: true },
    cashflowMonthly: [
      { m: 'Jul', inVal: 92000000, outVal: 44000000 },
      { m: 'Agu', inVal: 104000000, outVal: 48000000 },
      { m: 'Sep', inVal: 112000000, outVal: 51000000 },
      { m: 'Okt', inVal: 119000000, outVal: 55000000 },
      { m: 'Nov', inVal: 131000000, outVal: 60000000 },
      { m: 'Des', inVal: 148000000, outVal: 64000000 },
    ],
    accounts: [
      { id: 'jk-kas', code: '1-1001', name: 'Kas Tunai Studio', cat: 'Aset', normal: 'Debit', isCash: true, channel: 'Tunai', no: 'Petty-01' },
      { id: 'jk-bca', code: '1-1002', name: 'Bank BCA Bisnis Studio', cat: 'Aset', normal: 'Debit', isCash: true, channel: 'Bank', no: '8830-4410-22' },
      { id: 'jk-qris', code: '1-1004', name: 'QRIS / Virtual Account', cat: 'Aset', normal: 'Debit', isCash: true, channel: 'E-Wallet', no: 'NMID-99401' },
      { id: 'jk-inv', code: '1-1301', name: 'Persediaan Aset Digital', cat: 'Aset', normal: 'Debit', isCash: false },
      { id: 'jk-ap', code: '2-1001', name: 'Hutang Usaha Vendor (AP)', cat: 'Kewajiban', normal: 'Kredit', isCash: false },
      { id: 'jk-cap', code: '3-1001', name: 'Modal Disetor Studio', cat: 'Modal', normal: 'Kredit', isCash: false },
      { id: 'jk-rev', code: '4-1001', name: 'Pendapatan Jasa Retainer & Proyek', cat: 'Pendapatan', normal: 'Kredit', isCash: false },
      { id: 'jk-opex', code: '5-1001', name: 'Beban Produksi & Software', cat: 'Beban', normal: 'Debit', isCash: false },
    ],
    transactions: [
      {
        id: 'JRN-JK-01', date: '2026-12-01', branch: 'HQ', type: 'modal',
        note: 'Saldo Awal Jasa Kreatif Studio', reconciled: true, status: 'POSTED', user: 'Raka (Owner)',
        entries: [
          { accId: 'jk-bca', debit: 118000000, credit: 0 },
          { accId: 'jk-qris', debit: 14500000, credit: 0 },
          { accId: 'jk-kas', debit: 4500000, credit: 0 },
          { accId: 'jk-cap', debit: 0, credit: 137000000 },
        ],
      },
      {
        id: 'JRN-JK-02', date: '2026-12-05', branch: 'JKT', type: 'pemasukan',
        note: 'Termin 2 Campaign Branding PT Global Karya', reconciled: true, status: 'POSTED', user: 'Nadia (Admin)',
        entries: [
          { accId: 'jk-bca', debit: 35000000, credit: 0 },
          { accId: 'jk-rev', debit: 0, credit: 35000000 },
        ],
      },
    ],
    salesDocs: [
      { id: 'INV-JK-021', stage: 'INVOICE', customer: 'PT Global Karya', pic: 'Bpk. Anton', phone: '6281277889900', scale: 'Grosir', qty: 1, date: '2026-12-04', dueDays: 3, total: 45000000, paid: 35000000, courier: 'Digital Delivery', resi: 'REPO-7721', qrisLink: 'https://pay.keuangan.online/qris/JK-021', items: [{ name: 'Paket Rebranding & Web App', qty: 1, price: 45000000 }] },
    ],
    purchaseDocs: [],
    returns: [],
    suppliers: [
      { id: 'sup-jk1', code: 'SUP-JK01', name: 'PT Cloud Server Nusantara', category: 'Bahan Baku', priority: 'Utama', pic: 'Teuku Faisal', phone: '6281166554433', terms: 'Tempo 14 Hari', activeDebt: 4200000, overdueDebt: 0, agingBucket: 'Belum Jatuh Tempo', rating: 4.9, unitPrice: 4200000 },
    ],
    inventory: [
      { id: 'sku-jk1', sku: 'PKG-BRAND-01', barcode: '899700110011', name: 'Lisensi Asset & Font Komersial', unit: 'Paket', minStock: 5, buyPrice: 800000, retailPrice: 1500000, wholesalePrice: 1200000, min_wholesale_qty: 3, soldQty: 24, stocks: { 'Gudang Utama': 20, 'Toko Depan': 10, 'Gudang Cabang': 5 } },
    ],
    stockMovements: [],
    assets: [
      { id: 'AST-JK1', name: 'Workstation Mac Studio M2 Ultra (3 Unit)', cat: 'Inventaris', acqCost: 96000000, accumDep: 16000000, months: 36 },
    ],
    manufacturing: { boms: [], workOrders: [] },
    projects: [
      {
        id: 'PRJ-JK1', name: 'Produksi TVC & Kampanye Digital Q4', client: 'PT Global Karya', contract: 120000000,
        items: [
          { pos: 'Sewa Kamera & Studio', rab: 35000000, actual: 32000000 },
          { pos: 'Talent & Crew Produksi', rab: 40000000, actual: 38500000 },
        ],
      },
    ],
    team: [
      { name: 'Raka Pratama', email: 'raka@kreatifstudio.id', role: 'Owner', branch: 'Semua Cabang', twoFA: true },
      { name: 'Nadia Putri', email: 'nadia@kreatifstudio.id', role: 'Admin', branch: 'Kantor Pusat (HQ)', twoFA: true },
    ],
    auditLogs: [{ time: 'Hari ini, 12:10 WIB', user: 'Nadia (Admin)', action: 'Menerbitkan invoice termin proyek', ip: '182.1.44.19' }],
  },
  {
    id: 'ent-pribadi',
    name: 'Keuangan Pribadi',
    type: 'Manajemen Kas & Portofolio Pribadi',
    address: 'Jakarta Pusat, DKI Jakarta',
    npwp: '08.991.220.4-001.000',
    hppMethod: 'Moving Average',
    approvalThreshold: 25000000,
    modules: { manufaktur: false, proyek: false },
    tax: { ppnRate: 11, pphUmkm: false },
    security: { twoFA: true, aes256: true },
    cashflowMonthly: [
      { m: 'Jul', inVal: 24000000, outVal: 11000000 },
      { m: 'Agu', inVal: 24000000, outVal: 12500000 },
      { m: 'Sep', inVal: 26500000, outVal: 11800000 },
      { m: 'Okt', inVal: 25000000, outVal: 13200000 },
      { m: 'Nov', inVal: 27000000, outVal: 12000000 },
      { m: 'Des', inVal: 30000000, outVal: 13500000 },
    ],
    accounts: [
      { id: 'kr-kas', code: '1-1001', name: 'Kas Tunai Dompet', cat: 'Aset', normal: 'Debit', isCash: true, channel: 'Tunai', no: 'Cash' },
      { id: 'kr-bca', code: '1-1002', name: 'Bank BCA Pribadi', cat: 'Aset', normal: 'Debit', isCash: true, channel: 'Bank', no: '7710-2219-08' },
      { id: 'kr-mdr', code: '1-1003', name: 'Bank Mandiri Tabungan', cat: 'Aset', normal: 'Debit', isCash: true, channel: 'Bank', no: '5011-9921-00' },
      { id: 'kr-qris', code: '1-1004', name: 'QRIS / E-Wallet Pribadi', cat: 'Aset', normal: 'Debit', isCash: true, channel: 'E-Wallet', no: '0812-xxxx' },
      { id: 'kr-inv', code: '1-1301', name: 'Aset Barang Pribadi', cat: 'Aset', normal: 'Debit', isCash: false },
      { id: 'kr-ap', code: '2-1001', name: 'Tagihan Kartu / Cicilan', cat: 'Kewajiban', normal: 'Kredit', isCash: false },
      { id: 'kr-cap', code: '3-1001', name: 'Kekayaan Bersih Awal', cat: 'Modal', normal: 'Kredit', isCash: false },
      { id: 'kr-rev', code: '4-1001', name: 'Gaji & Dividen Usaha', cat: 'Pendapatan', normal: 'Kredit', isCash: false },
      { id: 'kr-opex', code: '5-1001', name: 'Pengeluaran Rumah Tangga', cat: 'Beban', normal: 'Debit', isCash: false },
    ],
    transactions: [
      {
        id: 'JRN-KR-01', date: '2026-12-01', branch: 'HQ', type: 'modal',
        note: 'Saldo Awal Multi-Rekening Pribadi', reconciled: true, status: 'POSTED', user: 'Owner',
        entries: [
          { accId: 'kr-bca', debit: 68000000, credit: 0 },
          { accId: 'kr-mdr', debit: 34500000, credit: 0 },
          { accId: 'kr-qris', debit: 2400000, credit: 0 },
          { accId: 'kr-kas', debit: 1100000, credit: 0 },
          { accId: 'kr-cap', debit: 0, credit: 106000000 },
        ],
      },
      {
        id: 'JRN-KR-02', date: '2026-12-05', branch: 'HQ', type: 'pemasukan',
        note: 'Dividen Bulanan UD Maju Jaya', reconciled: true, status: 'POSTED', user: 'Owner',
        entries: [
          { accId: 'kr-mdr', debit: 15000000, credit: 0 },
          { accId: 'kr-rev', debit: 0, credit: 15000000 },
        ],
      },
    ],
    salesDocs: [],
    purchaseDocs: [],
    returns: [],
    suppliers: [],
    inventory: [],
    stockMovements: [],
    assets: [],
    manufacturing: { boms: [], workOrders: [] },
    projects: [],
    team: [{ name: 'Raka Pratama', email: 'raka@pribadi.id', role: 'Owner', branch: 'Semua Cabang', twoFA: true }],
    auditLogs: [{ time: 'Hari ini, 08:00 WIB', user: 'Raka', action: 'Cek portofolio likuiditas pribadi', ip: '182.1.44.19' }],
  },
];
