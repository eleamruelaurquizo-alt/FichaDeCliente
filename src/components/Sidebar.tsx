import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  LayoutDashboard, 
  FileText, 
  ShieldCheck, 
  Compass, 
  Scale, 
  Calendar, 
  Palette, 
  CreditCard, 
  AlertOctagon, 
  User, 
  Sliders, 
  Building2, 
  X,
  ChevronRight,
  FolderOpen,
  Briefcase
} from 'lucide-react';

interface SidebarItem {
  id: string;
  label: string;
  icon: any;
  description: string;
  badge?: string | null;
  isDanger?: boolean;
  isHighlight?: boolean;
}

interface SidebarGroup {
  groupTitle: string;
  items: SidebarItem[];
}

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, activeTab, setActiveTab }) => {
  const { activeCase } = useApp();

  const moduleGroups: SidebarGroup[] = [
    {
      groupTitle: 'EXPEDIENTE DEL CLIENTE',
      items: [
        { 
          id: 'resumen', 
          label: 'Ficha Resumen 360°', 
          icon: LayoutDashboard, 
          description: 'Visión general del comprador e inmueble' 
        },
        { 
          id: 'documentos', 
          label: 'Full Kit 1 y 2 (Expediente)', 
          icon: FileText, 
          badge: `${activeCase.documents.filter(d => d.status === 'CARGADO' || d.status === 'APROBADO').length}/${activeCase.documents.length}`,
          description: 'Documentación requerida y formularios' 
        },
      ]
    },
    {
      groupTitle: 'ANÁLISIS COMERCIAL & CRÉDITO',
      items: [
        { 
          id: 'buro', 
          label: 'Buró Equifax & Citas', 
          icon: ShieldCheck, 
          badge: activeCase.equifax.score ? `${activeCase.equifax.score} pts` : null,
          description: 'Evaluación crediticia y Carta Compromiso' 
        },
        { 
          id: 'debito', 
          label: 'Débito Automático', 
          icon: CreditCard, 
          badge: activeCase.debito.status === 'FIRMADO_ACTIVO' ? 'Activo' : null,
          description: 'Cobro de cuotas en Banco Internacional' 
        },
      ]
    },
    {
      groupTitle: 'DISEÑO, LEGAL & OBRAS',
      items: [
        { 
          id: 'diseno', 
          label: 'Planos 00 & Licitación', 
          icon: Compass, 
          badge: activeCase.design.planos00Status === 'CARGADO' ? 'OK' : null,
          description: 'Adaptación de extras y presupuestos' 
        },
        { 
          id: 'legal', 
          label: 'Minutas & Notarización', 
          icon: Scale, 
          badge: activeCase.legal.notarizedDeedStatus === 'NOTARIZADO' ? 'Notarizado' : null,
          description: 'Promesa de compraventa y fideicomiso' 
        },
        { 
          id: 'cronograma', 
          label: 'Cronograma & Pre-Calif.', 
          icon: Calendar, 
          badge: activeCase.works.isFofisAlertTriggered ? 'FOFIS' : null,
          description: 'Motor de fechas automatizado (-15m, -6m)' 
        },
        { 
          id: 'acabados', 
          label: 'Elección de Acabados', 
          icon: Palette, 
          badge: activeCase.acabados.status === 'CONFIRMADO_FIRMADO' ? 'Firmado' : null,
          description: 'Personalización a 18 meses previos' 
        },
      ]
    },
    {
      groupTitle: 'GESTIÓN ESPECIAL & CLIENTE',
      items: [
        { 
          id: 'desistimiento', 
          label: 'Desistimiento & Resciliación', 
          icon: AlertOctagon, 
          badge: activeCase.currentStep.startsWith('DESISTIMIENTO') ? 'Activo' : null,
          isDanger: true,
          description: 'Simulador de penalidad y casos 1, 2 y 3' 
        },
        { 
          id: 'portal_cliente', 
          label: 'Portal del Comprador', 
          icon: User, 
          badge: 'Público',
          isHighlight: true,
          description: 'Vista transparente sin tecnicismos' 
        },
        { 
          id: 'configuracion', 
          label: 'Políticas & Parámetros', 
          icon: Sliders, 
          description: 'SLAs y matrices financieras' 
        },
      ]
    }
  ];

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 transition-opacity"
        />
      )}

      {/* Slide-out Sidebar Drawer */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-80 bg-[#0D2744] text-white flex flex-col shadow-2xl transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-[#071729]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#C5D3C5] text-[#0D2744] flex items-center justify-center font-bold">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <span className="font-serif font-black text-lg tracking-wide text-white block">
                COSTASOL
              </span>
              <span className="text-[10px] text-[#C5D3C5] uppercase tracking-wider block font-semibold">
                Módulos de la Plataforma
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Modules */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {moduleGroups.map((group, idx) => (
            <div key={idx} className="space-y-1.5">
              <span className="text-[10px] font-bold text-[#C5D3C5]/70 uppercase tracking-widest px-2.5 block">
                {group.groupTitle}
              </span>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;

                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        onClose();
                      }}
                      className={`w-full text-left p-2.5 rounded-xl transition flex items-center justify-between group ${
                        isActive
                          ? item.isDanger
                            ? 'bg-[#C37D86] text-white font-bold shadow-md'
                            : 'bg-[#C5D3C5] text-[#0D2744] font-bold shadow-md'
                          : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`p-1.5 rounded-lg shrink-0 ${
                          isActive 
                            ? item.isDanger ? 'bg-white/20 text-white' : 'bg-[#0D2744] text-[#C5D3C5]'
                            : 'bg-white/5 text-slate-300 group-hover:text-white'
                        }`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0 text-left">
                          <p className="text-xs truncate leading-snug">{item.label}</p>
                          <p className={`text-[10px] truncate ${
                            isActive ? (item.isDanger ? 'text-white/80' : 'text-[#0D2744]/80') : 'text-slate-400'
                          }`}>
                            {item.description}
                          </p>
                        </div>
                      </div>

                      {item.badge && (
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold shrink-0 ml-2 ${
                          isActive 
                            ? 'bg-black/20 text-white' 
                            : item.isDanger 
                            ? 'bg-[#C37D86]/30 text-[#C37D86]' 
                            : 'bg-white/10 text-[#C5D3C5]'
                        }`}>
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer info in sidebar */}
        <div className="p-4 border-t border-white/10 bg-[#071729] text-[11px] text-slate-400">
          <p className="font-semibold text-slate-300">CostaSol Guayaquil</p>
          <p className="text-[10px] text-slate-500">Km 19 Vía a la Costa • Prototipo Ficha Cliente</p>
        </div>
      </aside>
    </>
  );
};
