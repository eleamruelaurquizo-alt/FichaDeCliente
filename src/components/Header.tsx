import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { 
  Building2, 
  Menu, 
  Bell, 
  ChevronDown, 
  UserCheck, 
  Shield, 
  Compass, 
  Scale, 
  Landmark, 
  DollarSign, 
  Palette, 
  User, 
  RotateCcw,
  Check,
  Sparkles
} from 'lucide-react';

interface HeaderProps {
  onToggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleSidebar }) => {
  const { 
    cases, 
    activeCaseId, 
    activeCase, 
    setActiveCaseId, 
    currentRole, 
    setCurrentRole,
    notifications,
    unreadNotifsCount,
    markNotificationRead,
    resetToDefaultData
  } = useApp();

  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showCaseMenu, setShowCaseMenu] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);

  const roleDefinitions: { id: UserRole; label: string; icon: any; color: string }[] = [
    { id: 'comercial', label: 'Ejecutivo Comercial', icon: UserCheck, color: 'text-emerald-800' },
    { id: 'credito', label: 'Crédito y Cobranza', icon: Shield, color: 'text-blue-800' },
    { id: 'diseno', label: 'Diseño & Proyectos', icon: Compass, color: 'text-indigo-800' },
    { id: 'fideicomiso', label: 'Fideicomiso Mercantil', icon: Landmark, color: 'text-amber-800' },
    { id: 'legal', label: 'Asistente Legal', icon: Scale, color: 'text-purple-800' },
    { id: 'financiero', label: 'Gerencia Financiera', icon: DollarSign, color: 'text-teal-800' },
    { id: 'sac', label: 'SAC (Elección Acabados)', icon: Palette, color: 'text-[#C37D86]' },
    { id: 'cliente', label: 'Portal del Comprador', icon: User, color: 'text-[#0D2744] font-bold' },
  ];

  const currentRoleObj = roleDefinitions.find(r => r.id === currentRole) || roleDefinitions[0];
  const CurrentRoleIcon = currentRoleObj.icon;

  return (
    <header className="bg-white border-b border-[#EFE4D0] sticky top-0 z-40 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
        {/* Left: Hamburger Button + Brand */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-xl text-[#0D2744] hover:bg-[#FDF6E9] border border-slate-200 hover:border-[#C5D3C5] transition shadow-2xs flex items-center justify-center"
            title="Abrir menú de módulos"
          >
            <Menu className="w-5 h-5 text-[#0D2744]" />
          </button>

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#0D2744] flex items-center justify-center text-white shadow-sm">
              <Building2 className="w-5 h-5 text-[#C5D3C5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight text-[#0D2744] font-serif">
                  COSTASOL
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FDF6E9] text-[#0D2744] px-2 py-0.5 rounded border border-[#EFE4D0]">
                  Ficha del Cliente
                </span>
              </div>
              <p className="text-[10px] text-slate-500 tracking-wider hidden sm:block">
                CIUDAD QUE RESPIRA • GUAYAQUIL ECUADOR
              </p>
            </div>
          </div>
        </div>

        {/* Center: Case Selector */}
        <div className="relative">
          <button
            onClick={() => {
              setShowCaseMenu(!showCaseMenu);
              setShowRoleMenu(false);
              setShowNotifMenu(false);
            }}
            className="flex items-center gap-2 px-3 py-1.5 bg-[#FDF6E9] hover:bg-[#FAF2E4] border border-[#EFE4D0] rounded-xl text-xs transition"
          >
            <span className="w-2 h-2 rounded-full bg-[#0D2744]"></span>
            <div className="text-left">
              <span className="text-[9px] text-slate-500 block uppercase font-mono">Caso Seleccionado:</span>
              <span className="font-bold text-[#0D2744] truncate max-w-[150px] sm:max-w-[220px] inline-block align-bottom">
                {activeCase?.customer.fullName}
              </span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
          </button>

          {showCaseMenu && (
            <div className="absolute left-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-slate-200 p-2 z-50 animate-in fade-in zoom-in-95">
              <div className="px-2 py-1.5 text-[10px] font-bold text-slate-400 uppercase">
                Casos Post-Cotización Activos
              </div>
              <div className="space-y-1 max-h-60 overflow-y-auto">
                {cases.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      setActiveCaseId(c.id);
                      setShowCaseMenu(false);
                    }}
                    className={`w-full text-left p-2.5 rounded-lg text-xs transition flex items-start justify-between ${
                      c.id === activeCaseId 
                        ? 'bg-[#FDF6E9] text-[#0D2744] font-bold border border-[#C5D3C5]' 
                        : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div>
                      <p className="font-bold">{c.customer.fullName}</p>
                      <p className="text-[11px] text-slate-500">
                        {c.quotation.stage} • {c.quotation.unitCode} ({c.quotation.model})
                      </p>
                    </div>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-mono">
                      {c.code}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right side: Notifications, Role Dropdown (Requested on Top Right!) & Reset */}
        <div className="flex items-center gap-2">
          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifMenu(!showNotifMenu);
                setShowRoleMenu(false);
                setShowCaseMenu(false);
              }}
              className="relative p-2 rounded-xl text-slate-600 hover:text-[#0D2744] hover:bg-slate-100 border border-slate-200 transition"
              title="Notificaciones"
            >
              <Bell className="w-4 h-4 text-[#0D2744]" />
              {unreadNotifsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#C37D86] text-white rounded-full text-[10px] font-bold flex items-center justify-center">
                  {unreadNotifsCount}
                </span>
              )}
            </button>

            {showNotifMenu && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-2xl border border-slate-200 p-3 z-50 animate-in fade-in zoom-in-95">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <span className="font-bold text-xs text-[#0D2744]">
                    Notificaciones Operativas ({notifications.length})
                  </span>
                  <span className="text-[10px] text-slate-500">CostaSol Guayaquil</span>
                </div>
                <div className="space-y-2 mt-2 max-h-72 overflow-y-auto">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => markNotificationRead(n.id)}
                      className={`p-2.5 rounded-lg text-xs cursor-pointer transition border ${
                        n.read ? 'bg-slate-50/60 border-slate-200/60 text-slate-500' : 'bg-[#FDF6E9] border-[#C5D3C5] text-[#0D2744] font-medium'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-1">
                        <span className="font-bold text-[#0D2744]">{n.title}</span>
                        <span className="text-[10px] text-slate-400">{n.createdAt}</span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1">{n.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* TOP-RIGHT ROLES DROPDOWN (Explicitly requested by user) */}
          <div className="relative">
            <button
              onClick={() => {
                setShowRoleMenu(!showRoleMenu);
                setShowCaseMenu(false);
                setShowNotifMenu(false);
              }}
              className="flex items-center gap-2 px-3 py-1.5 bg-[#0D2744] text-white rounded-xl text-xs font-semibold hover:bg-[#071729] transition shadow-xs border border-[#0D2744]"
            >
              <CurrentRoleIcon className="w-3.5 h-3.5 text-[#C5D3C5]" />
              <div className="text-left hidden sm:block">
                <span className="text-[9px] text-[#C5D3C5] block leading-none uppercase font-mono">Rol Activo:</span>
                <span className="font-bold truncate max-w-[130px] inline-block">{currentRoleObj.label}</span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-[#C5D3C5]" />
            </button>

            {showRoleMenu && (
              <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-2xl border border-slate-200 p-2 z-50 animate-in fade-in zoom-in-95">
                <div className="px-3 py-2 text-[10px] font-bold text-slate-400 uppercase border-b border-slate-100 flex items-center justify-between">
                  <span>Seleccionar Rol de Usuario</span>
                  <span className="text-[#C37D86]">CostaSol</span>
                </div>
                <div className="space-y-1 mt-1 max-h-80 overflow-y-auto">
                  {roleDefinitions.map((role) => {
                    const Icon = role.icon;
                    const isSelected = currentRole === role.id;

                    return (
                      <button
                        key={role.id}
                        onClick={() => {
                          setCurrentRole(role.id);
                          setShowRoleMenu(false);
                        }}
                        className={`w-full text-left p-2.5 rounded-lg text-xs transition flex items-center justify-between ${
                          isSelected
                            ? 'bg-[#FDF6E9] text-[#0D2744] font-bold border border-[#C5D3C5]'
                            : 'hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className={`w-4 h-4 ${role.color}`} />
                          <span>{role.label}</span>
                        </div>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#0D2744]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Reset button */}
          <button
            onClick={resetToDefaultData}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition border border-transparent hover:border-slate-200"
            title="Restablecer Datos Demo"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
};
