'use client';

import React, { useEffect, useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { DASHBOARD_BRANCHES, NAV_GROUPS, ROUTE_META } from '@/lib/routes';
import { CurrencyCode } from '@/lib/types';
import { AppIcon } from '@/components/Icons';
import { SearchModal } from '@/components/modals/SearchModal';
import { NewEntityModal } from '@/components/modals/NewEntityModal';
import { TransactionModal } from '@/components/modals/TransactionModal';
import { JournalDetailModal } from '@/components/modals/JournalDetailModal';
import { NewAccountModal } from '@/components/modals/NewAccountModal';
import { NewQuoteModal } from '@/components/modals/NewQuoteModal';
import { NewPoModal } from '@/components/modals/NewPoModal';
import { WhatsAppModal } from '@/components/modals/WhatsAppModal';
import { PrintPreviewModal } from '@/components/modals/PrintPreviewModal';
import { ReturnModal } from '@/components/modals/ReturnModal';
import { BarcodeModal } from '@/components/modals/BarcodeModal';
import { StockInModal } from '@/components/modals/StockInModal';
import { NewProductModal } from '@/components/modals/NewProductModal';

export function DesktopShell({ children }: { children: React.ReactNode }) {
  const {
    entities,
    entityId,
    entity,
    branch,
    currency,
    sidebarCollapsed,
    dashboardTreeOpen,
    openTabs,
    pathname,
    toast,
    getMetrics,
    navigate,
    closeTab,
    closeOtherTabs,
    toggleSidebarCollapse,
    toggleDashboardTree,
    setBranch,
    setCurrency,
    switchEntity,
    setSearchOpen,
    setNewEntityOpen,
    openTxModal,
    closeTxModal,
    setJrnDetailId,
    setNewAccountOpen,
    setNewQuoteOpen,
    setNewPoOpen,
    closeWaModal,
    closePrintModal,
    setReturnModalKind,
    setBarcodeSkuId,
    closeStockInModal,
    setNewProductOpen,
  } = useErp();

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const card = target?.closest?.('.saas-card') as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', e.clientX - r.left + 'px');
      card.style.setProperty('--my', e.clientY - r.top + 'px');
    };
    document.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => document.removeEventListener('pointermove', onPointerMove);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setNewEntityOpen(false);
        closeTxModal();
        setJrnDetailId(null);
        setNewAccountOpen(false);
        setNewQuoteOpen(false);
        setNewPoOpen(false);
        closeWaModal();
        closePrintModal();
        setReturnModalKind(null);
        setBarcodeSkuId(null);
        closeStockInModal();
        setNewProductOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [
    setSearchOpen,
    setNewEntityOpen,
    closeTxModal,
    setJrnDetailId,
    setNewAccountOpen,
    setNewQuoteOpen,
    setNewPoOpen,
    closeWaModal,
    closePrintModal,
    setReturnModalKind,
    setBarcodeSkuId,
    closeStockInModal,
    setNewProductOpen,
  ]);

  const m = getMetrics(entity);
  const isDashBranchActive = DASHBOARD_BRANCHES.some((b) => b.path === pathname);

  return (
    <>
      <div id="desktop-web-shell">
        {/* 1. PERSISTENT LEFT DESKTOP SIDEBAR (256px) */}
        <aside
          id="app-sidebar"
          className={`bg-white border-r border-slate-200 flex flex-col justify-between select-none ${
            sidebarCollapsed ? 'is-collapsed' : ''
          }`}
        >
          <div className="flex flex-col min-h-0 flex-1">
            {/* Brand Header */}
            <div className="h-[56px] px-4 border-b border-slate-200 flex items-center justify-between shrink-0 sb-center">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polygon points="12 2 2 7 12 12 22 7 12 2" />
                    <polyline points="2 17 12 22 22 17" />
                    <polyline points="2 12 12 17 22 12" />
                  </svg>
                </div>
                <div className="sb-hide min-w-0">
                  <div className="font-bold text-sm tracking-tight text-slate-900 truncate">
                    Keuangan<span className="text-emerald-600">.online</span>
                  </div>
                </div>
              </div>
              <span className="sb-hide text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 border border-slate-200">
                ERP
              </span>
            </div>

            {/* Entity Switcher Card */}
            <div className="sb-hide px-3 pt-3 pb-1 shrink-0">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/90 space-y-1.5">
                <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-slate-400 px-0.5">
                  <span>Entitas Aktif</span>
                  <button
                    type="button"
                    onClick={() => setNewEntityOpen(true)}
                    className="text-emerald-700 hover:underline font-bold"
                  >
                    + Entitas Baru
                  </button>
                </div>
                <select
                  value={entityId}
                  onChange={(e) => switchEntity(e.target.value)}
                  aria-label="Pilih Entitas Sidebar"
                  className="w-full h-8 px-2.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900 cursor-pointer"
                >
                  {entities.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Grouped Desktop Navigation */}
            <nav id="sidebar-nav" className="flex-1 overflow-y-auto px-3 py-3 space-y-4 text-xs">
              {NAV_GROUPS.map((grp) => {
                const visibleItems = grp.items.filter((it) => !it.optionalKey || entity.modules[it.optionalKey]);
                return (
                  <div key={grp.title}>
                    <div className="sb-hide px-2.5 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      {grp.title}
                    </div>
                    <div className="space-y-0.5">
                      {visibleItems.map((it) => {
                        if (it.isTreeParent && it.children) {
                          return (
                            <div key={it.id} className="space-y-0.5">
                              <button
                                type="button"
                                onClick={toggleDashboardTree}
                                title={it.label}
                                className={`sb-center w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left ${
                                  isDashBranchActive
                                    ? 'bg-emerald-50 text-emerald-800 font-semibold'
                                    : 'text-slate-700 hover:bg-slate-100 font-medium'
                                }`}
                              >
                                <span className="flex items-center gap-2.5 min-w-0">
                                  <span className={isDashBranchActive ? 'text-emerald-600' : 'text-slate-500'}>
                                    <AppIcon name={it.icon} />
                                  </span>
                                  <span className="sb-hide truncate">{it.label}</span>
                                </span>
                                <svg
                                  className={`sb-hide w-3.5 h-3.5 text-slate-400 transition-transform duration-150 ${
                                    dashboardTreeOpen ? 'rotate-180 text-emerald-600' : ''
                                  }`}
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.2"
                                >
                                  <polyline points="6 9 12 15 18 9" />
                                </svg>
                              </button>

                              {dashboardTreeOpen && !sidebarCollapsed && (
                                <div className="tree-branch-list py-0.5 space-y-0.5">
                                  {it.children.map((ch) => {
                                    const chActive = ch.path === pathname;
                                    return (
                                      <button
                                        key={ch.id}
                                        type="button"
                                        onClick={() => navigate(ch.path)}
                                        className={`tree-branch-item ${
                                          chActive ? 'is-active-branch' : ''
                                        } w-full flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-md text-left ${
                                          chActive
                                            ? 'bg-emerald-50/90 text-emerald-800 font-semibold'
                                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-normal'
                                        }`}
                                      >
                                        <span className="flex items-center gap-2 min-w-0">
                                          <span className={chActive ? 'text-emerald-600' : 'text-slate-400'}>
                                            <AppIcon name={ch.icon} />
                                          </span>
                                          <span className="text-[11px] truncate">{ch.short}</span>
                                        </span>
                                        {ch.badge && (
                                          <span className="text-[9px] font-mono text-slate-400 shrink-0">{ch.badge}</span>
                                        )}
                                      </button>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          );
                        }

                        const itemPath = it.path || '/';
                        const isActive = itemPath === pathname;
                        const badgeText =
                          it.id === 'transaksi' && m.pendingCount > 0 ? `${m.pendingCount}` : it.badge;

                        return (
                          <button
                            key={it.id}
                            type="button"
                            onClick={() => navigate(itemPath)}
                            title={it.label}
                            className={`sb-center w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left ${
                              isActive
                                ? 'bg-emerald-50 text-emerald-800 font-semibold'
                                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-medium'
                            }`}
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              <span className={isActive ? 'text-emerald-600' : 'text-slate-400'}>
                                <AppIcon name={it.icon} />
                              </span>
                              <span className="sb-hide truncate">{it.label}</span>
                            </span>
                            {badgeText && (
                              <span
                                className={`sb-hide px-1.5 py-0.5 text-[9px] font-mono rounded ${
                                  it.id === 'transaksi' && m.pendingCount > 0
                                    ? 'bg-amber-100 text-amber-800 font-bold'
                                    : 'bg-slate-100 text-slate-500'
                                } shrink-0`}
                              >
                                {badgeText}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </nav>
          </div>

          {/* Footer Security & Realtime Sync Badge */}
          <div className="p-3 border-t border-slate-200 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/keamanan')}
              title="Status Keamanan & Realtime Sync"
              className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-slate-100 text-[11px] text-slate-600 sb-center"
            >
              <span className="flex items-center gap-2 min-w-0">
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                <span className="sb-hide font-semibold text-slate-800 truncate">2FA &amp; AES-256</span>
              </span>
              <span className="sb-hide font-mono text-[10px] text-emerald-700">Realtime Sync</span>
            </button>
          </div>
        </aside>

        {/* 2. RIGHT DESKTOP WORKSPACE */}
        <div id="main-workspace-col" className="flex-1 flex flex-col min-w-0">
          {/* TOP DESKTOP COMMAND BAR (56px) */}
          <header
            className={`sticky top-0 z-30 h-[56px] shrink-0 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-6 flex items-center justify-between gap-4 ${
              isScrolled ? 'is-scrolled' : ''
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={toggleSidebarCollapse}
                title="Lipat / Perluas Sidebar"
                className="w-8 h-8 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 inline-flex items-center justify-center shrink-0"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <line x1="9" y1="3" x2="9" y2="21" />
                </svg>
              </button>

              <div className="h-4 w-px bg-slate-200 shrink-0" />

              <select
                value={entityId}
                onChange={(e) => switchEntity(e.target.value)}
                aria-label="Pilih Entitas Usaha"
                className="h-8 px-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-900 cursor-pointer shrink-0"
              >
                {entities.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.name}
                  </option>
                ))}
              </select>

              <select
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                aria-label="Pilih Cabang"
                className="h-8 px-2.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700 cursor-pointer shrink-0"
              >
                <option value="ALL">Semua Cabang (Konsolidasi)</option>
                <option value="HQ">Kantor Pusat (HQ)</option>
                <option value="JKT">Cabang Jakarta</option>
                <option value="SBY">Cabang Surabaya</option>
              </select>

              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                aria-label="Pilih Mata Uang"
                className="h-8 px-2.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-xs font-mono font-semibold text-slate-700 cursor-pointer shrink-0"
              >
                <option value="IDR">IDR</option>
                <option value="USD">USD</option>
                <option value="SGD">SGD</option>
              </select>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="h-8 px-3 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-500 text-xs inline-flex items-center gap-2"
              >
                <svg
                  className="w-3.5 h-3.5 text-slate-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <span>Cari modul...</span>
                <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-400">
                  ⌘K
                </kbd>
              </button>

              <button
                type="button"
                onClick={() => openTxModal('pemasukan')}
                className="h-8 px-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                <span>+ Catat Transaksi</span>
              </button>
            </div>
          </header>

          {/* CHROME-STYLE BROWSER TAB STRIP */}
          <div
            id="chrome-tab-bar"
            className="sticky top-[56px] z-20 h-[36px] shrink-0 bg-slate-200/75 border-b border-slate-200 px-5 pt-1 flex items-end justify-between gap-2 select-none"
          >
            <div
              id="chrome-tabs-list"
              role="tablist"
              className="flex items-end gap-1 overflow-x-auto no-scrollbar min-w-0 flex-1 h-full"
            >
              {openTabs.map((tabPath) => {
                const meta = ROUTE_META[tabPath] || { path: tabPath, label: tabPath, icon: 'dash' as const };
                const isActive = tabPath === pathname;
                const canClose = !(openTabs.length === 1 && tabPath === '/');
                return (
                  <div
                    key={tabPath}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => navigate(tabPath)}
                    className={`chrome-tab group flex items-center justify-between gap-2 px-3.5 h-[31px] rounded-t-lg cursor-pointer min-w-[160px] max-w-[235px] shrink-0 text-xs ${
                      isActive
                        ? 'chrome-tab-active font-semibold border-t border-x border-slate-200 -mb-px z-10'
                        : 'text-slate-600 hover:bg-slate-200 hover:text-slate-900 font-medium border-t border-x border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 min-w-0">
                      <span className={`${isActive ? 'text-emerald-600' : 'text-slate-400'} shrink-0`}>
                        <AppIcon name={meta.icon} />
                      </span>
                      <span className="truncate">{meta.label}</span>
                    </span>
                    {canClose ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          closeTab(tabPath);
                        }}
                        title="Tutup Tab"
                        className="w-4 h-4 rounded-full inline-flex items-center justify-center text-[11px] leading-none shrink-0 text-slate-400 hover:bg-slate-300/80 hover:text-slate-900"
                      >
                        ×
                      </button>
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                    )}
                  </div>
                );
              })}
            </div>

            <div id="chrome-tabs-actions" className="flex items-center gap-1.5 pb-1 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                title="Buka Tab Baru (⌘K)"
                className="w-6 h-6 rounded-md hover:bg-slate-300/70 text-slate-700 inline-flex items-center justify-center font-semibold text-sm"
              >
                +
              </button>
              {openTabs.length > 1 && (
                <button
                  type="button"
                  onClick={closeOtherTabs}
                  className="px-2.5 py-0.5 rounded-md bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 text-[10px] font-medium whitespace-nowrap"
                >
                  Tutup Lainnya
                </button>
              )}
            </div>
          </div>

          {/* MAIN DESKTOP CONTENT AREA */}
          <main id="app-main" className="flex-1 w-full max-w-[1440px] mx-auto px-6 py-6 min-w-0 fresh">
            {children}
          </main>
        </div>
      </div>

      {/* ALL MODALS */}
      <SearchModal />
      <NewEntityModal />
      <TransactionModal />
      <JournalDetailModal />
      <NewAccountModal />
      <NewQuoteModal />
      <NewPoModal />
      <WhatsAppModal />
      <PrintPreviewModal />
      <ReturnModal />
      <BarcodeModal />
      <StockInModal />
      <NewProductModal />

      {/* TOAST CONTAINER */}
      {toast && (
        <div id="toast-container" className="fixed bottom-5 right-5 z-50 pointer-events-none">
          <div
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl shadow-lg border text-xs font-medium ${
              toast.kind === 'success'
                ? 'bg-slate-900 text-white border-slate-800'
                : 'bg-rose-950 text-white border-rose-800'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${toast.kind === 'success' ? 'bg-emerald-400' : 'bg-rose-400'}`}
            />
            <span>{toast.msg}</span>
          </div>
        </div>
      )}
    </>
  );
}
