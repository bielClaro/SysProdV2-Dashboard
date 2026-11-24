import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LogOut,
  ShieldCheck,
  Pin,
  PinOff,
} from 'lucide-react';
import { AppBrandBadge } from '../components/AppBrandBadge';

export function SidebarNav({ ctx }: { ctx: any }) {
  const {
    adminNavItems,
    currentView,
    handleLogout,
    hojeBr,
    isLogoHovered,
    isSidebarCollapsed,
    isSidebarExpanded,
    isSidebarPinned,
    operatorNavItems,
    roleLabelMap,
    setCurrentView,
    setIsLogoHovered,
    setIsSidebarHovered,
    setIsSidebarPinned,
    totalPintadasHoje,
    userRole,
  } = ctx;
  return (
    <>
      <header className="md:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-[#12141C]/90 backdrop-blur-2xl border-b border-white/10">
        <div className="flex items-center gap-3">
          <AppBrandBadge className="w-9 h-9" />
          <div>
            <h1 className="text-sm font-bold text-white leading-tight">SysProd V2</h1>
            <p className="text-[11px] text-slate-400">
              {roleLabelMap[userRole] || 'Operador'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleLogout}
            className="p-2 rounded-xl bg-rose-500/15 border border-rose-500/25 text-rose-300"
            title="Sair"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      <nav className="md:hidden sticky top-[57px] z-30 flex items-center gap-1.5 overflow-x-auto px-3 py-2 bg-[#0E1017]/95 backdrop-blur-xl border-b border-white/10">
        {operatorNavItems.map((item) => {
          const Icon = item.icon;
          const active = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                active
                  ? 'bg-[#0072CE] text-white shadow-[0_0_15px_rgba(0,114,206,0.45)]'
                  : 'bg-white/[0.04] text-slate-400 hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}

        {adminNavItems.length > 0 && (
          <>
            <div className="h-5 w-px bg-white/15 mx-1 shrink-0" />
            {adminNavItems.map((item) => {
              const Icon = item.icon;
              const active = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                    active
                      ? 'bg-[#0072CE] text-white shadow-[0_0_15px_rgba(0,114,206,0.45)]'
                      : 'bg-white/[0.04] text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </>
        )}
      </nav>

      <motion.div
        animate={{ width: isSidebarExpanded ? 272 : 84 }}
        transition={{ duration: 0.22, ease: 'easeInOut' }}
        className="hidden md:block shrink-0 relative z-30"
      >
        <motion.aside
          onMouseEnter={() => setIsSidebarHovered(true)}
          onMouseLeave={() => {
            setIsSidebarHovered(false);
            setIsLogoHovered(false);
          }}
          animate={{ width: isSidebarExpanded ? 272 : 84 }}
          transition={{ duration: 0.22, ease: 'easeInOut' }}
          className="fixed top-0 left-0 h-screen z-40 flex flex-col justify-between bg-[#12141C]/90 backdrop-blur-2xl border-r border-white/10 shadow-[12px_0_40px_rgba(0,0,0,0.6),inset_-1px_0_1px_rgba(255,255,255,0.08)] select-none overflow-x-hidden overflow-y-auto"
        >
          <div className="p-4">
            <div className="flex items-center mb-6 pl-1">
              <button
                type="button"
                onClick={() => setIsSidebarPinned((prev) => !prev)}
                onMouseEnter={() => setIsLogoHovered(true)}
                onMouseLeave={() => setIsLogoHovered(false)}
                title={
                  isSidebarPinned
                    ? 'Desafixar barra lateral'
                    : 'Fixar barra lateral'
                }
                className="relative w-11 h-11 flex items-center justify-center rounded-xl transition-colors cursor-pointer shrink-0 group"
              >
                <AnimatePresence mode="wait">
                  {isLogoHovered ? (
                    <motion.div
                      key="toggle-icon"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.14 }}
                      className="w-10 h-10 rounded-xl bg-white/[0.08] border border-white/15 flex items-center justify-center text-white shadow-[0_0_15px_rgba(0,114,206,0.35)]"
                    >
                      {isSidebarPinned ? (
                        <PinOff className="w-5 h-5 text-[#3b82f6]" />
                      ) : (
                        <Pin className="w-5 h-5 text-[#3b82f6] rotate-45" />
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="app-logo"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={{ duration: 0.14 }}
                    >
                      <AppBrandBadge className="w-10 h-10" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>

              <div
                className={`ml-3 min-w-0 whitespace-nowrap transition-opacity duration-200 ${
                  isSidebarCollapsed ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
              >
                <h1 className="text-base font-bold text-white tracking-tight">SysProd V2</h1>
                <p className="text-[11px] text-slate-400 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-[#3b82f6] shrink-0" />
                  <span>{roleLabelMap[userRole] || 'Operador'}</span>
                </p>
              </div>
            </div>

          <nav className="space-y-1.5">
            {operatorNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                  title={isSidebarCollapsed ? item.label : undefined}
                  className={`w-full flex items-center justify-between pl-4 pr-3.5 py-3 rounded-xl text-sm font-medium transition-colors relative group cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[#0072CE]/30 to-[#0072CE]/10 text-white border border-[#0072CE]/45 shadow-[0_0_20px_rgba(0,114,206,0.2)]'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.05] border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-[#3b82f6]' : 'text-slate-400 group-hover:text-white'}`} />
                    <span
                      className={`whitespace-nowrap transition-opacity duration-200 ${
                        isSidebarCollapsed ? 'opacity-0' : 'opacity-100'
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                  {typeof item.badge === 'number' && (
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-semibold shrink-0 transition-opacity duration-200 ${
                        isSidebarCollapsed ? 'opacity-0' : 'opacity-100'
                      } ${isActive ? 'bg-[#0072CE] text-white' : 'bg-white/10 text-slate-300'}`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}

            {adminNavItems.length > 0 && (
              <div className="pt-3 mt-3 border-t border-white/10 space-y-1.5">
                <div
                  className={`pl-4 pb-1 h-5 text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 whitespace-nowrap transition-opacity duration-200 ${
                    isSidebarCollapsed ? 'opacity-0' : 'opacity-100'
                  }`}
                >
                  <ShieldCheck className="w-3 h-3 text-[#3b82f6] shrink-0" />
                  <span>GESTAO</span>
                </div>
                {adminNavItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentView === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setCurrentView(item.id)}
                      title={isSidebarCollapsed ? item.label : undefined}
                      className={`w-full flex items-center justify-between pl-4 pr-3.5 py-3 rounded-xl text-sm font-medium transition-colors relative group cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-[#0072CE]/30 to-[#0072CE]/10 text-white border border-[#0072CE]/45 shadow-[0_0_20px_rgba(0,114,206,0.2)]'
                          : 'text-slate-400 hover:text-white hover:bg-white/[0.05] border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-[#3b82f6]' : 'text-slate-400 group-hover:text-white'}`} />
                        <span
                          className={`whitespace-nowrap transition-opacity duration-200 ${
                            isSidebarCollapsed ? 'opacity-0' : 'opacity-100'
                          }`}
                        >
                          {item.label}
                        </span>
                      </div>
                      {typeof item.badge === 'number' && (
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full font-semibold shrink-0 transition-opacity duration-200 ${
                            isSidebarCollapsed ? 'opacity-0' : 'opacity-100'
                          } ${isActive ? 'bg-[#0072CE] text-white' : 'bg-white/10 text-slate-300'}`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10 space-y-2.5">
          <div
            title={`Pintadas Hoje: ${totalPintadasHoje} peças`}
            className="h-[68px] rounded-2xl bg-white/[0.04] border border-white/10 px-3.5 flex flex-col justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)] overflow-hidden"
          >
            {isSidebarCollapsed ? (
              <div className="flex flex-col items-center justify-center">
                <span className="text-[10px] text-slate-400">Hoje</span>
                <span className="text-sm font-bold text-white">{totalPintadasHoje}</span>
              </div>
            ) : (
              <div className="whitespace-nowrap">
                <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                  <span>Pintadas Hoje</span>
                  <span className="text-emerald-400 font-semibold">{hojeBr}</span>
                </div>
                <div className="text-2xl font-bold text-white tracking-tight">
                  {totalPintadasHoje.toLocaleString('pt-BR')}{' '}
                  <span className="text-xs font-normal text-slate-400">peças</span>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={handleLogout}
            title="Sair do Sistema"
            className="w-full flex items-center pl-4 pr-3.5 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 text-rose-300 text-xs font-semibold transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span
              className={`ml-3.5 whitespace-nowrap transition-opacity duration-200 ${
                isSidebarCollapsed ? 'opacity-0' : 'opacity-100'
              }`}
            >
              Sair
            </span>
          </button>
          </div>
        </motion.aside>
      </motion.div>
    </>
  );
}
