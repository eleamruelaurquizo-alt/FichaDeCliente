import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  CheckCircle2, 
  Clock, 
  FileText, 
  AlertTriangle, 
  TrendingUp, 
  Building2, 
  Calendar, 
  DollarSign, 
  Send, 
  ShieldCheck,
  Compass,
  ArrowRight
} from 'lucide-react';

interface OverviewTabProps {
  setActiveTab: (tab: string) => void;
  onOpenDigitalForm: (formType: any) => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({ setActiveTab, onOpenDigitalForm }) => {
  const { activeCase, currentRole, addCaseNote } = useApp();
  const { customer, quotation, equifax, design, legal, works, desistimiento, notes } = activeCase;
  const [noteInput, setNoteInput] = React.useState('');

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    addCaseNote(activeCase.id, noteInput.trim());
    setNoteInput('');
  };

  const kit1Docs = activeCase.documents.filter(d => d.kit === 1);
  const kit1Done = kit1Docs.filter(d => d.status === 'CARGADO' || d.status === 'APROBADO').length;

  const kit2Docs = activeCase.documents.filter(d => d.kit === 2 && d.requiredFor.includes(customer.employmentType));
  const kit2Done = kit2Docs.filter(d => d.status === 'CARGADO' || d.status === 'APROBADO').length;

  return (
    <div className="space-y-6">
      {/* Quick Action Alert based on active role */}
      <div className="bg-emerald-900/5 border border-emerald-800/20 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-800 text-white flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-emerald-200" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Estado de la Ficha: <span className="text-emerald-800 uppercase">{activeCase.currentStep.replace(/_/g, ' ')}</span>
            </h3>
            <p className="text-xs text-slate-600">
              Cotización #{quotation.proformaNumber} aprobada • Reserva de ${quotation.reservationAmount.toLocaleString()} acreditada en Fideicomiso {quotation.stage}.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('documentos')}
            className="px-3.5 py-2 text-xs font-semibold bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg transition shadow-xs flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5" /> Gestionar Documentos
          </button>
          <button
            onClick={() => setActiveTab('buro')}
            className="px-3.5 py-2 text-xs font-semibold bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg transition flex items-center gap-1.5"
          >
            <ShieldCheck className="w-3.5 h-3.5" /> Buró Equifax
          </button>
        </div>
      </div>

      {/* Grid: 3 Main Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Checklist Documental */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Recolección de Información</span>
              <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                Full Kit 1 & 2
              </span>
            </div>

            <h4 className="font-bold text-slate-900 text-base mb-2">Expediente del Cliente</h4>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center p-2 rounded bg-slate-50 border border-slate-100">
                <span className="text-slate-700">Full Kit 1 (Inmediato):</span>
                <span className="font-bold text-emerald-700">{kit1Done} / {kit1Docs.length}</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded bg-slate-50 border border-slate-100">
                <span className="text-slate-700">Full Kit 2 (SLA 24h a 8 días):</span>
                <span className="font-bold text-slate-700">{kit2Done} / {kit2Docs.length}</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded bg-slate-50 border border-slate-100">
                <span className="text-slate-700">Origen de Fondos (UAFE):</span>
                <span className="font-bold text-slate-800">{customer.fundOrigin}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('documentos')}
            className="mt-4 w-full py-2 text-xs font-semibold text-emerald-800 hover:text-emerald-950 flex items-center justify-center gap-1 border border-emerald-200 rounded-lg hover:bg-emerald-50 transition"
          >
            Ver Detalle de Documentos <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Card 2: Procesos Técnicos & Legales en Paralelo */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Avance en Paralelo</span>
              <span className="text-xs font-semibold text-blue-800 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                Diseño & Legal
              </span>
            </div>

            <h4 className="font-bold text-slate-900 text-base mb-2">Planos 00 & Minutas</h4>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center p-2 rounded bg-slate-50 border border-slate-100">
                <span className="text-slate-700">Planos 00 (Diseño):</span>
                <span className={`font-bold ${design.planos00Status === 'CARGADO' ? 'text-emerald-700' : 'text-amber-700'}`}>
                  {design.planos00Status}
                </span>
              </div>
              <div className="flex justify-between items-center p-2 rounded bg-slate-50 border border-slate-100">
                <span className="text-slate-700">Revisión Fideicomiso:</span>
                <span className="font-bold text-slate-700">
                  {legal.minutaAdhesionGenerated ? 'Aprobado OK' : 'Pendiente'}
                </span>
              </div>
              <div className="flex justify-between items-center p-2 rounded bg-slate-50 border border-slate-100">
                <span className="text-slate-700">Promesa Notarizada:</span>
                <span className={`font-bold ${legal.notarizedDeedStatus === 'NOTARIZADO' ? 'text-emerald-700' : 'text-slate-500'}`}>
                  {legal.notarizedDeedStatus}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('legal')}
            className="mt-4 w-full py-2 text-xs font-semibold text-blue-800 hover:text-blue-950 flex items-center justify-center gap-1 border border-blue-200 rounded-lg hover:bg-blue-50 transition"
          >
            Ver Minutas y Notaría <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Card 3: Cronograma de Obras & Automatización */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Tiempos Calculados</span>
              <span className="text-xs font-semibold text-purple-800 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                Fechas Clave
              </span>
            </div>

            <h4 className="font-bold text-slate-900 text-base mb-2">Hitos del Inmueble</h4>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center p-2 rounded bg-slate-50 border border-slate-100">
                <span className="text-slate-700">Entrega Estimada:</span>
                <span className="font-bold text-slate-900">{works.fechaEstimadaEntrega || 'No fijada'}</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded bg-slate-50 border border-slate-100">
                <span className="text-slate-700">Fecha Meta (-45 días):</span>
                <span className="font-bold text-purple-800">{works.fechaMetaBien || 'Auto'}</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded bg-slate-50 border border-slate-100">
                <span className="text-slate-700">1era Pre-Calif. Equifax:</span>
                <span className="font-bold text-slate-800">{works.fechaPrimeraPreCalificacion || 'Auto'}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('cronograma')}
            className="mt-4 w-full py-2 text-xs font-semibold text-purple-800 hover:text-purple-950 flex items-center justify-center gap-1 border border-purple-200 rounded-lg hover:bg-purple-50 transition"
          >
            Ver Cronograma Automatizado <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Financial Details Table & Addons */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <h4 className="font-bold text-slate-900 text-base mb-4 flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-emerald-800" />
          Estructura Financiera de la Propiedad (Proforma N° {quotation.proformaNumber})
        </h4>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
            <span className="text-[11px] text-slate-500 uppercase block">Precio de Lista:</span>
            <span className="text-base font-bold text-slate-800">${quotation.listPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
            <span className="text-[11px] text-slate-500 uppercase block">Descuento Otorgado:</span>
            <span className="text-base font-bold text-emerald-700">-${quotation.grantedDiscount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="bg-emerald-50 p-3 rounded-lg border border-emerald-100">
            <span className="text-[11px] text-emerald-700 uppercase font-semibold block">Precio Venta Final:</span>
            <span className="text-base font-black text-emerald-900">${quotation.finalSalePrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
            <span className="text-[11px] text-slate-500 uppercase block">Saldo a Financiar:</span>
            <span className="text-base font-bold text-slate-800">${quotation.financedAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
          </div>
        </div>

        {/* Custom additions from quotation */}
        {quotation.customAdditions.length > 0 && (
          <div className="mb-6">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
              Complementos y Adicionales Solicitados en Cotización:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {quotation.customAdditions.map((item, index) => (
                <div key={index} className="flex justify-between items-center p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="font-medium text-slate-800">{item.name}</span>
                  <span className="font-bold text-emerald-800">${item.cost.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Schedule of Down Payment installments preview */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Estructuración de Entrada ({quotation.downPaymentPercent}% = ${quotation.downPaymentTotal.toLocaleString()})
            </span>
            <span className="text-xs text-slate-500">
              {quotation.installmentsSchedule.filter(i => i.status === 'PAGADO').length} de {quotation.installmentsSchedule.length} cuotas pagadas
            </span>
          </div>
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-100 text-slate-600 font-semibold uppercase text-[10px]">
                <tr>
                  <th className="p-2.5">Cuota</th>
                  <th className="p-2.5">Vencimiento</th>
                  <th className="p-2.5">Valor</th>
                  <th className="p-2.5">Estado</th>
                  <th className="p-2.5">Fecha Pago / Medio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {quotation.installmentsSchedule.slice(0, 5).map((inst) => (
                  <tr key={inst.number} className="hover:bg-slate-50">
                    <td className="p-2.5 font-semibold text-slate-800">{inst.label}</td>
                    <td className="p-2.5 text-slate-600">{inst.dueDate}</td>
                    <td className="p-2.5 font-bold text-slate-900">${inst.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                    <td className="p-2.5">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        inst.status === 'PAGADO' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {inst.status}
                      </span>
                    </td>
                    <td className="p-2.5 text-slate-500">{inst.paidDate || '—'} {inst.paymentMethod ? `(${inst.paymentMethod})` : ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Internal Activity & Notes Log */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <h4 className="font-bold text-slate-900 text-base mb-3">Bitácora de Observaciones y Coordinación Interdepartamental</h4>
        
        <form onSubmit={handleAddNote} className="flex gap-2 mb-4">
          <input
            type="text"
            value={noteInput}
            onChange={(e) => setNoteInput(e.target.value)}
            placeholder="Escriba un acuerdo, registro de llamada o nota interna..."
            className="flex-1 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-emerald-600"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition"
          >
            <Send className="w-3.5 h-3.5" /> Agregar
          </button>
        </form>

        <div className="space-y-2.5 max-h-60 overflow-y-auto">
          {notes.map((note) => (
            <div key={note.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200/80 text-xs">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-semibold text-slate-800 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                  {note.author} ({note.role})
                </span>
                <span className="text-[10px] text-slate-400">{note.createdAt}</span>
              </div>
              <p className="text-slate-600 leading-relaxed">{note.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
