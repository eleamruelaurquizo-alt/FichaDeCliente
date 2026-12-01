import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  User, 
  MapPin, 
  Phone, 
  Mail, 
  Building2, 
  DollarSign, 
  ShieldCheck, 
  ShieldAlert, 
  FileText, 
  AlertOctagon,
  CheckCircle2,
  Calendar,
  Layers,
  ArrowUpRight
} from 'lucide-react';

interface ClientSummaryHeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const ClientSummaryHeader: React.FC<ClientSummaryHeaderProps> = ({ activeTab, setActiveTab }) => {
  const { activeCase, financeSettings } = useApp();
  const { customer, quotation, equifax, works, currentStep } = activeCase;

  const isLowScore = equifax.status === 'CONSULTADO' && equifax.score < financeSettings.minEquifaxScore;

  return (
    <div className="space-y-3">
      {/* Executive Case Dossier: 3 Clear Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        {/* Card 1: Datos del Comprador (Col 5) */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-[#EFE4D0] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#0D2744]" />
                Datos del Comprador
              </span>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] px-2.5 py-0.5 rounded-full font-bold bg-[#FDF6E9] text-[#0D2744] border border-[#C5D3C5]">
                  {customer.buyerType}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full font-medium bg-slate-100 text-slate-700">
                  {customer.employmentType}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-[#0D2744] text-[#C5D3C5] font-serif font-black text-lg flex items-center justify-center shrink-0 shadow-xs">
                {customer.fullName.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0">
                <h2 className="text-base sm:text-lg font-bold text-[#0D2744] font-serif truncate leading-tight">
                  {customer.fullName}
                </h2>
                <p className="text-xs text-slate-600 mt-0.5 font-mono">
                  C.C. / RUC: <strong className="text-slate-900">{customer.identification}</strong>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-4 text-xs text-slate-600">
              <div className="flex items-center gap-1.5 truncate">
                <Phone className="w-3.5 h-3.5 text-[#C37D86] shrink-0" />
                <span className="truncate">{customer.phone}</span>
              </div>
              <div className="flex items-center gap-1.5 truncate">
                <Mail className="w-3.5 h-3.5 text-[#C37D86] shrink-0" />
                <span className="truncate">{customer.email}</span>
              </div>
              <div className="flex items-center gap-1.5 truncate col-span-2">
                <MapPin className="w-3.5 h-3.5 text-[#C37D86] shrink-0" />
                <span className="truncate">{customer.address}, {customer.city}</span>
              </div>
            </div>
          </div>

          {customer.spouseName && (
            <div className="mt-3 pt-2.5 border-t border-slate-100 text-[11px] text-slate-500">
              Cónyuge: <strong className="text-slate-800">{customer.spouseName}</strong> ({customer.spouseIdentification})
            </div>
          )}
        </div>

        {/* Card 2: Detalle del Inmueble CostaSol (Col 4) */}
        <div className="lg:col-span-4 bg-[#FDF6E9] rounded-2xl p-5 border border-[#EFE4D0] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#EFE4D0]">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-[#0D2744]" />
                Inmueble Seleccionado
              </span>
              <span className="text-[10px] px-2.5 py-0.5 rounded-full font-bold bg-[#0D2744] text-white">
                Etapa {quotation.stage}
              </span>
            </div>

            <div className="space-y-2">
              <div>
                <span className="text-sm font-bold text-[#0D2744] block">
                  {quotation.model} ({quotation.propertyType})
                </span>
                <span className="text-xs text-slate-600 font-semibold block">
                  Ubicación: {quotation.unitCode} (Mz. {quotation.manzana} - Solar {quotation.solar})
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                <div className="bg-white p-2 rounded-lg border border-[#EFE4D0]">
                  <span className="text-[10px] text-slate-400 block uppercase">Área Útil</span>
                  <strong className="text-[#0D2744]">{quotation.usefulAreaM2} m²</strong>
                </div>
                <div className="bg-white p-2 rounded-lg border border-[#EFE4D0]">
                  <span className="text-[10px] text-slate-400 block uppercase">Precio Final</span>
                  <strong className="text-[#0D2744]">${quotation.finalSalePrice.toLocaleString()}</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-[#EFE4D0] flex items-center justify-between text-xs">
            <span className="text-slate-600">Reserva Pagada:</span>
            <span className="font-bold text-[#0D2744] flex items-center gap-1 bg-white px-2 py-0.5 rounded border border-[#C5D3C5]">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> ${quotation.reservationAmount.toLocaleString()} USD
            </span>
          </div>
        </div>

        {/* Card 3: Buró Crediticio & Acciones Rápidas (Col 3) */}
        <div className="lg:col-span-3 bg-white rounded-2xl p-5 border border-[#EFE4D0] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Buró Crediticio Equifax
              </span>
              <span className="text-[10px] font-semibold text-slate-500">
                Mínimo: {financeSettings.minEquifaxScore} pts
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 mt-1">
              <div>
                <span className={`text-2xl font-black block ${
                  isLowScore ? 'text-[#C37D86]' : 'text-[#0D2744]'
                }`}>
                  {equifax.score} <span className="text-xs font-normal text-slate-400">pts</span>
                </span>
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full inline-block ${
                  isLowScore ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                }`}>
                  {equifax.category}
                </span>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-slate-400 block uppercase">Asesor a Cargo</span>
                <span className="text-xs font-bold text-slate-800 block truncate max-w-[110px]">
                  {quotation.advisorName}
                </span>
              </div>
            </div>

            {/* Score visual meter bar */}
            <div className="w-full bg-slate-100 rounded-full h-1.5 mt-3 overflow-hidden">
              <div 
                className={`h-full rounded-full ${isLowScore ? 'bg-[#C37D86]' : 'bg-[#0D2744]'}`}
                style={{ width: `${(equifax.score / 999) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-4 pt-2 border-t border-slate-100">
            <button
              onClick={() => setActiveTab('buro')}
              className="py-1.5 px-2 bg-[#FDF6E9] hover:bg-[#FAF2E4] border border-[#EFE4D0] text-[#0D2744] text-xs font-bold rounded-lg text-center transition flex items-center justify-center gap-1"
            >
              Ver Buró <ArrowUpRight className="w-3 h-3" />
            </button>
            <button
              onClick={() => setActiveTab('desistimiento')}
              className="py-1.5 px-2 bg-[#C37D86]/10 hover:bg-[#C37D86]/20 border border-[#C37D86]/30 text-[#8F434C] text-xs font-bold rounded-lg text-center transition flex items-center justify-center gap-1"
            >
              <AlertOctagon className="w-3 h-3" /> Desistir
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
