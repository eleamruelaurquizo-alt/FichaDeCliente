import React from 'react';
import { useApp } from '../context/AppContext';
import { WorkflowStep } from '../types';
import { 
  CheckCircle, 
  Clock, 
  CircleDot, 
  FileCheck2, 
  Compass, 
  Scale, 
  Building2, 
  Palette, 
  AlertOctagon, 
  Sparkles 
} from 'lucide-react';

export const WorkflowTracker: React.FC = () => {
  const { activeCase, updateCaseStep } = useApp();
  const { currentStep, quotation, works, desistimiento } = activeCase;

  const isDesistimiento = currentStep.startsWith('DESISTIMIENTO');

  const stepsList: {
    key: WorkflowStep;
    label: string;
    subtext: string;
    icon: any;
  }[] = [
    {
      key: 'COTIZACION_APROBADA',
      label: 'Cotización Aprobada',
      subtext: `Proforma #${quotation.proformaNumber}`,
      icon: FileCheck2,
    },
    {
      key: 'RESERVA_PAGADA',
      label: 'Reserva & Kit 1',
      subtext: `$${quotation.reservationAmount.toLocaleString()} Inmediato`,
      icon: CircleDot,
    },
    {
      key: 'DOCS_FULL_KIT_2',
      label: 'Full Kit 2 & Buró',
      subtext: '24h a 8 días • Equifax',
      icon: Clock,
    },
    {
      key: 'REVISION_FIDEICOMISO',
      label: 'Planos 00 & Fideicomiso',
      subtext: 'En paralelo',
      icon: Compass,
    },
    {
      key: 'MINUTAS_ELABORADAS',
      label: 'Minutas & Legal',
      subtext: 'Promesa y Adhesión',
      icon: Scale,
    },
    {
      key: 'PROMESA_NOTARIZADA',
      label: 'Promesa Notarizada',
      subtext: 'Notaría 81ª Guayaquil',
      icon: Building2,
    },
    {
      key: 'PLANOS_CONSTRUCCION',
      label: 'Cronograma & Pre-Calif.',
      subtext: '1ª y 2ª Precalificación',
      icon: CheckCircle,
    },
    {
      key: 'ELECCION_ACABADOS',
      label: 'Elección de Acabados',
      subtext: '18 meses pre-entrega',
      icon: Palette,
    },
    {
      key: 'ENTREGA_DEL_BIEN',
      label: 'Crédito Final & Entrega',
      subtext: works.fechaEstimadaEntrega || 'Fecha Vencimiento',
      icon: Sparkles,
    },
  ];

  const stepIndexOrder: Record<WorkflowStep, number> = {
    COTIZACION_APROBADA: 0,
    RESERVA_PAGADA: 1,
    DOCS_FULL_KIT_1: 1,
    DOCS_FULL_KIT_2: 2,
    REVISION_FIDEICOMISO: 3,
    MINUTAS_ELABORADAS: 4,
    VALIDACION_LEGAL: 4,
    FIRMA_PROMESA: 4,
    FIRMA_CLIENTE_COORDINADA: 4,
    PROMESA_NOTARIZADA: 5,
    PRIMERA_PRECALIF_CREDITO: 6,
    PLANOS_CONSTRUCCION: 6,
    LICITACION_CONTRATAR: 6,
    SEGUNDA_PRECALIF_CREDITO: 6,
    APROBACION_FINANCIERA_CONSTRUCCION: 6,
    ELECCION_ACABADOS: 7,
    VALIDACION_CREDITO_FINAL: 8,
    ENTREGA_DEL_BIEN: 8,
    DESISTIMIENTO_CASO_1: 99,
    DESISTIMIENTO_CASO_2: 99,
    DESISTIMIENTO_CASO_3: 99,
  };

  const currentIndex = stepIndexOrder[currentStep] ?? 0;

  return (
    <div className="bg-white border-b border-[#EFE4D0] px-4 sm:px-6 lg:px-8 py-3.5">
      {isDesistimiento ? (
        <div className="bg-[#C37D86]/10 border border-[#C37D86]/30 rounded-xl p-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#C37D86] text-white flex items-center justify-center">
              <AlertOctagon className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-[#8F434C] text-xs sm:text-sm">
                TRÁMITE DE DESISTIMIENTO ACTIVO ({currentStep.replace('DESISTIMIENTO_', '').replace('_', ' ')})
              </h4>
              <p className="text-[11px] text-slate-600">
                Motivo: {desistimiento.reason || 'Trámite de resolución o resciliación'} • Estado: {desistimiento.status}
              </p>
            </div>
          </div>
          <button
            onClick={() => updateCaseStep(activeCase.id, 'RESERVA_PAGADA')}
            className="px-3 py-1.5 text-xs font-bold bg-white border border-[#C37D86] text-[#8F434C] hover:bg-[#C37D86]/10 rounded-lg transition"
          >
            Reanudar Proceso Normal
          </button>
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Ciclo de Vida del Caso:
              </span>
              <span className="text-[11px] font-bold text-[#0D2744] bg-[#FDF6E9] px-2 py-0.5 rounded border border-[#C5D3C5]">
                {currentStep.replace(/_/g, ' ')}
              </span>
            </div>
            <span className="text-[11px] text-slate-500 font-medium">
              CostaSol <strong className="text-[#0D2744]">{quotation.stage}</strong> • {quotation.unitCode}
            </span>
          </div>

          {/* Stepper Line & Points */}
          <div className="relative pt-1">
            <div className="absolute top-4 left-4 right-4 h-1 bg-[#FDF6E9] -z-0">
              <div 
                className="h-1 bg-[#0D2744] transition-all duration-500"
                style={{ width: `${Math.min(100, (currentIndex / (stepsList.length - 1)) * 100)}%` }}
              ></div>
            </div>

            <div className="grid grid-cols-3 md:grid-cols-9 gap-1 relative z-10">
              {stepsList.map((step, idx) => {
                const Icon = step.icon;
                const isCompleted = idx < currentIndex;
                const isCurrent = idx === currentIndex;

                return (
                  <div
                    key={step.key}
                    onClick={() => updateCaseStep(activeCase.id, step.key)}
                    className="flex flex-col items-center text-center cursor-pointer group"
                    title={`Hacer clic para situarse en: ${step.label}`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                        isCompleted
                          ? 'bg-[#C5D3C5] text-[#0D2744] shadow-xs'
                          : isCurrent
                          ? 'bg-[#0D2744] text-white ring-4 ring-[#C5D3C5]/40 shadow-sm scale-110'
                          : 'bg-white border-2 border-slate-200 text-slate-400 group-hover:border-slate-300'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle className="w-4 h-4 text-[#0D2744]" />
                      ) : (
                        <Icon className="w-4 h-4" />
                      )}
                    </div>
                    <span
                      className={`text-[10px] font-bold mt-1.5 leading-tight ${
                        isCurrent
                          ? 'text-[#0D2744]'
                          : isCompleted
                          ? 'text-slate-800'
                          : 'text-slate-400'
                      }`}
                    >
                      {step.label}
                    </span>
                    <span className="text-[9px] text-slate-400 hidden sm:block mt-0.5 truncate max-w-full px-1">
                      {step.subtext}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
