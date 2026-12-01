import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { WorkflowTracker } from './components/WorkflowTracker';
import { ClientSummaryHeader } from './components/ClientSummaryHeader';
import { OverviewTab } from './components/tabs/OverviewTab';
import { DocumentKitTab } from './components/tabs/DocumentKitTab';
import { BuroCreditoTab } from './components/tabs/BuroCreditoTab';
import { PlanosDisenoTab } from './components/tabs/PlanosDisenoTab';
import { LegalMinutasTab } from './components/tabs/LegalMinutasTab';
import { CronogramaObrasTab } from './components/tabs/CronogramaObrasTab';
import { AcabadosTab } from './components/tabs/AcabadosTab';
import { DebitoAutomaticoTab } from './components/tabs/DebitoAutomaticoTab';
import { DesistimientoTab } from './components/tabs/DesistimientoTab';
import { PortalClienteTab } from './components/tabs/PortalClienteTab';
import { ConfiguracionTab } from './components/tabs/ConfiguracionTab';
import { DigitalFormModal } from './components/modals/DigitalFormModal';
import { NewCaseModal } from './components/modals/NewCaseModal';
import { DocumentItem } from './types';
import { 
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
  LayoutDashboard,
  PlusCircle,
  Menu,
  Layers
} from 'lucide-react';

const MainApp: React.FC = () => {
  const { currentRole, activeCase, updateDocumentStatus } = useApp();
  const [activeTab, setActiveTab] = useState<string>('resumen');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // Modals state
  const [digitalModalOpen, setDigitalModalOpen] = useState(false);
  const [currentFormType, setCurrentFormType] = useState<NonNullable<DocumentItem['digitalFormType']>>('RECIBO_PROVISIONAL');
  const [newCaseModalOpen, setNewCaseModalOpen] = useState(false);

  // Sync tab if user switches to 'cliente' role
  React.useEffect(() => {
    if (currentRole === 'cliente') {
      setActiveTab('portal_cliente');
    }
  }, [currentRole]);

  const handleOpenDigitalForm = (formType: NonNullable<DocumentItem['digitalFormType']>) => {
    setCurrentFormType(formType);
    setDigitalModalOpen(true);
  };

  const handleDigitalSignComplete = () => {
    const matchedDoc = activeCase.documents.find(d => d.digitalFormType === currentFormType);
    if (matchedDoc) {
      updateDocumentStatus(activeCase.id, matchedDoc.id, 'APROBADO', true);
    }
  };

  const tabsConfig = [
    { id: 'resumen', label: 'Resumen 360°', icon: LayoutDashboard },
    { id: 'documentos', label: 'Expediente Documental (Kits 1 y 2)', icon: FileText, badge: `${activeCase.documents.filter(d => d.status === 'CARGADO' || d.status === 'APROBADO').length}/${activeCase.documents.length}` },
    { id: 'buro', label: 'Buró Equifax', icon: ShieldCheck, badge: activeCase.equifax.score ? `${activeCase.equifax.score} pts` : null },
    { id: 'diseno', label: 'Planos 00 & Obras', icon: Compass },
    { id: 'legal', label: 'Minutas & Notaría', icon: Scale },
    { id: 'cronograma', label: 'Cronograma Automatizado', icon: Calendar, badge: activeCase.works.isFofisAlertTriggered ? 'FOFIS' : null },
    { id: 'acabados', label: 'Elección de Acabados', icon: Palette },
    { id: 'debito', label: 'Débito Automático', icon: CreditCard },
    { id: 'desistimiento', label: 'Desistimiento & Resciliación', icon: AlertOctagon, isDanger: true },
    { id: 'portal_cliente', label: 'Portal Comprador', icon: User, isHighlight: true },
    { id: 'configuracion', label: 'Parámetros Financieros', icon: Sliders },
  ];

  return (
    <div className="min-h-screen bg-[#F8F6F0] font-sans text-[#0D2744] flex flex-col selection:bg-[#C5D3C5] selection:text-[#0D2744]">
      {/* Slide-out Sidebar Drawer with Hamburger */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />

      {/* Global Header (includes Hamburger on left and Roles dropdown on top-right) */}
      <Header onToggleSidebar={() => setIsSidebarOpen(true)} />

      {/* Workflow Stepper Tracker */}
      <WorkflowTracker />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-5 space-y-5 flex-1">
        
        {/* Top bar with module indicator and new case button */}
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-[#FDF6E9] border border-[#EFE4D0] rounded-xl text-xs font-bold text-[#0D2744] shadow-2xs transition"
            >
              <Menu className="w-3.5 h-3.5 text-[#0D2744]" />
              <span>Ver Todos los Módulos</span>
            </button>
            <span className="text-xs text-slate-400">/</span>
            <span className="text-xs font-bold text-[#0D2744] bg-[#FDF6E9] px-2.5 py-1 rounded-lg border border-[#EFE4D0]">
              {tabsConfig.find(t => t.id === activeTab)?.label || 'Módulo'}
            </span>
          </div>

          <button
            onClick={() => setNewCaseModalOpen(true)}
            className="px-3.5 py-1.5 bg-[#0D2744] hover:bg-[#071729] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition"
          >
            <PlusCircle className="w-3.5 h-3.5 text-[#C5D3C5]" /> 
            <span>Nueva Ficha desde Cotización</span>
          </button>
        </div>

        {/* Client Summary Dossier Header (Redesigned as requested in image.png) */}
        <ClientSummaryHeader activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Quick Horizontal Module Bar for instant switching */}
        <div className="bg-white rounded-xl border border-[#EFE4D0] p-1.5 shadow-2xs overflow-x-auto">
          <div className="flex items-center gap-1 min-w-max">
            {tabsConfig.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
                    isActive
                      ? tab.isDanger
                        ? 'bg-[#C37D86] text-white shadow-xs'
                        : 'bg-[#0D2744] text-white shadow-xs'
                      : tab.isDanger
                      ? 'text-[#C37D86] hover:bg-[#C37D86]/10'
                      : 'text-slate-600 hover:text-[#0D2744] hover:bg-[#FDF6E9]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : tab.isDanger
                          ? 'bg-[#C37D86]/20 text-[#8F434C]'
                          : 'bg-[#C5D3C5] text-[#0D2744]'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Tab Content Area */}
        <div className="pb-12">
          {activeTab === 'resumen' && (
            <OverviewTab setActiveTab={setActiveTab} onOpenDigitalForm={handleOpenDigitalForm} />
          )}

          {activeTab === 'documentos' && (
            <DocumentKitTab onOpenDigitalForm={handleOpenDigitalForm} />
          )}

          {activeTab === 'buro' && (
            <BuroCreditoTab />
          )}

          {activeTab === 'diseno' && (
            <PlanosDisenoTab />
          )}

          {activeTab === 'legal' && (
            <LegalMinutasTab onOpenDigitalForm={handleOpenDigitalForm} />
          )}

          {activeTab === 'cronograma' && (
            <CronogramaObrasTab />
          )}

          {activeTab === 'acabados' && (
            <AcabadosTab onOpenDigitalForm={handleOpenDigitalForm} />
          )}

          {activeTab === 'debito' && (
            <DebitoAutomaticoTab onOpenDigitalForm={handleOpenDigitalForm} />
          )}

          {activeTab === 'desistimiento' && (
            <DesistimientoTab onOpenDigitalForm={handleOpenDigitalForm} />
          )}

          {activeTab === 'portal_cliente' && (
            <PortalClienteTab onOpenDigitalForm={handleOpenDigitalForm} setActiveTab={setActiveTab} />
          )}

          {activeTab === 'configuracion' && (
            <ConfiguracionTab />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-[#EFE4D0] py-4 text-center text-xs text-slate-500">
        <p className="font-bold text-[#0D2744]">
          CostaSol — Ciudad que Respira • Constructora Thalía Victoria S.A. & Fideicomiso Mercantil CostaSol
        </p>
        <p className="text-[11px] text-slate-400 mt-0.5">
          Guayaquil, Ecuador • Ficha del Cliente & Gestión Integral Post-Cotización
        </p>
      </footer>

      {/* Digital Form Inspection & Editor Modal (with interactive field filling and PDF generator) */}
      <DigitalFormModal
        isOpen={digitalModalOpen}
        onClose={() => setDigitalModalOpen(false)}
        formType={currentFormType}
        caseData={activeCase}
        onSignComplete={handleDigitalSignComplete}
      />

      {/* New Case Creation Modal */}
      <NewCaseModal
        isOpen={newCaseModalOpen}
        onClose={() => setNewCaseModalOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}
