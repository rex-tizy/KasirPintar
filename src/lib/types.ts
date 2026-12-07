export type CurrencyCode = 'IDR' | 'USD' | 'SGD';
export type BgMode = 'NET' | 'WAVES' | 'OFF';

export interface Account {
  id: string;
  code: string;
  name: string;
  cat: 'Aset' | 'Kewajiban' | 'Modal' | 'Pendapatan' | 'Beban';
  normal: 'Debit' | 'Kredit';
  isCash: boolean;
  channel?: 'Tunai' | 'Bank' | 'E-Wallet';
  no?: string;
}

export interface JournalEntryLine {
  accId: string;
  debit: number;
  credit: number;
}

export interface Transaction {
  id: string;
  date: string;
  branch: string;
  type: string;
  note: string;
  reconciled: boolean;
  status: 'POSTED' | 'PENDING_APPROVAL' | 'REJECTED' | 'VOID';
  user: string;
  entries: JournalEntryLine[];
}

export interface SalesDocItem {
  name: string;
  qty: number;
  price: number;
}

export interface SalesDoc {
  id: string;
  stage: 'QUOTATION' | 'DELIVERY' | 'INVOICE';
  customer: string;
  pic: string;
  phone: string;
  scale: 'Grosir' | 'Eceran';
  qty: number;
  date: string;
  dueDays: number;
  total: number;
  paid: number;
  courier: string;
  resi: string;
  qrisLink: string;
  items: SalesDocItem[];
}

export interface PurchaseDoc {
  id: string;
  stage: 'PO' | 'RECEIVED' | 'BILL';
  supplier: string;
  date: string;
  total: number;
  paid: number;
  dueDate: string;
  warehouse: string;
}

export interface ReturnDoc {
  id: string;
  kind: 'SALES' | 'PURCHASE';
  refId: string;
  party: string;
  item: string;
  qty: number;
  amount: number;
  reason: string;
  date: string;
}

export interface Supplier {
  id: string;
  code: string;
  name: string;
  category: string;
  priority: string;
  pic: string;
  phone: string;
  terms: string;
  activeDebt: number;
  overdueDebt: number;
  agingBucket: string;
  rating: number;
  unitPrice: number;
}

export interface InventoryItem {
  id: string;
  sku: string;
  barcode: string;
  name: string;
  unit: string;
  minStock: number;
  buyPrice: number;
  retailPrice: number;
  wholesalePrice: number;
  min_wholesale_qty: number;
  soldQty: number;
  stocks: Record<string, number>;
}

export interface StockMovement {
  time: string;
  sku: string;
  name: string;
  wh: string;
  type: string;
  qty: number;
  unitCost: number;
  totalVal: number;
  ref: string;
  supplierName: string;
  supplierCode: string;
  supplierPhone: string;
  batch: string;
}

export interface FixedAsset {
  id: string;
  name: string;
  cat: string;
  acqCost: number;
  accumDep: number;
  months: number;
}

export interface BomMaterial {
  skuId: string;
  name: string;
  qty: number;
  cost: number;
}

export interface Bom {
  id: string;
  name: string;
  outputSkuId: string;
  materials: BomMaterial[];
  overhead: number;
}

export interface WorkOrder {
  id: string;
  bom: string;
  batch: number;
  totalCogs: number;
  date: string;
  status: string;
}

export interface ProjectItem {
  pos: string;
  rab: number;
  actual: number;
}

export interface Project {
  id: string;
  name: string;
  client: string;
  contract: number;
  items: ProjectItem[];
}

export interface TeamMember {
  name: string;
  email: string;
  role: string;
  branch: string;
  twoFA: boolean;
}

export interface AuditLog {
  time: string;
  user: string;
  action: string;
  ip: string;
}

export interface CashflowMonth {
  m: string;
  inVal: number;
  outVal: number;
}

export interface Entity {
  id: string;
  name: string;
  type: string;
  address: string;
  npwp: string;
  hppMethod: 'Moving Average' | 'FIFO';
  approvalThreshold: number;
  modules: {
    manufaktur: boolean;
    proyek: boolean;
  };
  tax: {
    ppnRate: number;
    pphUmkm: boolean;
  };
  security: {
    twoFA: boolean;
    aes256: boolean;
  };
  cashflowMonthly: CashflowMonth[];
  accounts: Account[];
  transactions: Transaction[];
  salesDocs: SalesDoc[];
  purchaseDocs: PurchaseDoc[];
  returns: ReturnDoc[];
  suppliers: Supplier[];
  inventory: InventoryItem[];
  stockMovements: StockMovement[];
  assets: FixedAsset[];
  manufacturing: {
    boms: Bom[];
    workOrders: WorkOrder[];
  };
  projects: Project[];
  team: TeamMember[];
  auditLogs: AuditLog[];
}

export interface PosCartItem {
  skuId: string;
  qty: number;
}

export interface ReplicationInfo {
  primary: string;
  secondary: string;
  lagMs: number;
  lastSync: string;
  syncedRows: number;
  status: string;
}
