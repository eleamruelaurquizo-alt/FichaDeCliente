import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DocumentItem } from '../../types';
import { STAGE_BANK_ACCOUNTS } from '../../data/mockData';
import { 
  Scale, 
  FileText, 
  CheckCircle2, 
  Building2, 
  Calendar, 
  DollarSign, 
  Download, 
  PenTool, 
  AlertTriangle,
  Upload,
  Clock,
  Printer
} from 'lucide-react';

interface LegalMinutasTabProps {
  onOpenDigitalForm: (formType: NonNullable<DocumentItem['digitalFormType']>) => void;
}

export const LegalMinutasTab: React.FC<LegalMinutasTabProps> = ({ onOpenDigitalForm }) => {
  const { 
    activeCase, 
    currentRole, 
    approveFideicomiso, 
    approveLegalMinuta, 
    registerNotarizedPromise 
  } = useApp();

  const { customer, quotation, design, legal, works } = activeCase;
  const stageBank = STAGE_BANK_ACCOUNTS[quotation.stage] || STAGE_BANK_ACCOUNTS.Catania;

  const [deliveryDateInput, setDeliveryDateInput] = useState(works.fechaEstimadaEntrega || quotation.estimatedDeliveryDate);
  const [notaryFeeInput, setNotaryFeeInput] = useState(legal.notaryFeeCalculated || 345.50);
  const [originalDocsDelivered, setOriginalDocsDelivered] = useState(legal.originalDocsDeliveredToTrust);

  const canGenerateMinutas = (design.planos00Status === 'CARGADO' || design.planos00Status === 'APROBADO');

  // Breakdown of Notarial Expenses for Guayaquil
  const notaryBreakdown = [
    { concept: 'Derechos Notariales por Otorgamiento de Promesa de Compraventa', amount: 180.00 },
    { concept: 'Diligencia de Reconocimiento de Firmas (Comparecientes Promotora, Fiduciaria y Cliente)', amount: 65.50 },
    { concept: 'Protocolización de Planos 00 y Proforma Oficial como Anexos Habilitantes', amount: 45.00 },
    { concept: 'Copias Certificadas de Primera y Segunda Matriz para Fideicomiso y Comprador', amount: 35.00 },
    { concept: 'Gastos de Razón Notarial y Habilitación de Sistema Registral', amount: 20.00 },
  ];

  const totalNotaryExpenses = notaryBreakdown.reduce((sum, item) => sum + item.amount, 0);

  const handleRegisterNotarizedDeed = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deliveryDateInput) {
      alert('Por favor ingrese la Fecha Estimada de Entrega del Bien.');
      return;
    }
    registerNotarizedPromise(activeCase.id, deliveryDateInput, notaryFeeInput);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-800 to-slate-900 text-white flex items-center justify-center shadow-md">
              <Scale className="w-6 h-6 text-purple-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900">
                  Equipo Legal, Fideicomiso & Notarización
                </h3>
                <span className="text-[11px] bg-purple-100 text-purple-800 font-bold px-2.5 py-0.5 rounded-full">
                  Notaría Octogésima Primera de Guayaquil
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Generación de Minuta de Promesa de Compraventa y Contrato de Adhesión al Fideicomiso Mercantil CostaSol.
              </p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Estado Legal</span>
            <span className={`text-xs font-bold px-3 py-1 rounded-full inline-block mt-0.5 ${
              legal.notarizedDeedStatus === 'NOTARIZADO' 
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' 
                : legal.legalReviewStatus === 'APROBADO_OK'
                ? 'bg-blue-100 text-blue-800 border border-blue-300'
                : 'bg-amber-100 text-amber-800 border border-amber-300'
            }`}>
              {legal.notarizedDeedStatus === 'NOTARIZADO' ? 'PROMESA NOTARIZADA' : legal.legalReviewStatus}
            </span>
          </div>
        </div>

        {/* Validation Steps Indicators */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-slate-500 block text-[11px]">Paso 1: Planos 00 Diseño</span>
            <strong className={`block mt-1 ${design.planos00Status === 'CARGADO' || design.planos00Status === 'APROBADO' ? 'text-emerald-700' : 'text-amber-700'}`}>
              {design.planos00Status === 'CARGADO' || design.planos00Status === 'APROBADO' ? '✅ Planos 00 Disponibles' : '⚠️ Pendiente de Diseño'}
            </strong>
          </div>

          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-slate-500 block text-[11px]">Paso 2: Validación Fideicomiso</span>
            <strong className={`block mt-1 ${legal.minutaPromesaGenerated ? 'text-emerald-700' : 'text-amber-700'}`}>
              {legal.minutaPromesaGenerated ? '✅ Visto Bueno Fiduciaria' : 'En revisión de documentos'}
            </strong>
          </div>

          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-slate-500 block text-[11px]">Paso 3: Aprobación Legal</span>
            <strong className={`block mt-1 ${legal.legalReviewStatus === 'APROBADO_OK' ? 'text-emerald-700' : 'text-slate-700'}`}>
              {legal.legalReviewStatus === 'APROBADO_OK' ? '✅ Aprobado OK para Firma' : 'Revisión en trámite'}
            </strong>
          </div>
        </div>
      </div>

      {/* Minutas Generator & Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Minuta Promesa */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-800" />
              <h4 className="font-bold text-slate-900 text-sm">Minuta de Promesa de Compraventa</h4>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600">
              Formato Notarial Estándar
            </span>
          </div>

          <p className="text-xs text-slate-600">
            Incluye datos del cliente, cónyuge, Promotora (Constructora Thalía Victoria S.A.), 
            alícuota de terreno y como anexos oficiales: <strong>Proforma Aprobada N° {quotation.proformaNumber}</strong> y <strong>Planos 00</strong>.
          </p>

          <div className="flex items-center gap-2 pt-2">
            <button
              onClick={() => onOpenDigitalForm('MINUTA_PROMESA')}
              className="px-3.5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition"
            >
              <PenTool className="w-3.5 h-3.5" /> Ver / Editar Minuta Promesa
            </button>
            {legal.legalReviewStatus !== 'APROBADO_OK' && (
              <button
                onClick={() => approveLegalMinuta(activeCase.id)}
                className="px-3.5 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition"
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> Visto Bueno Legal (OK)
              </button>
            )}
          </div>
        </div>

        {/* Minuta Contrato Adhesión Fideicomiso */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-purple-800" />
              <h4 className="font-bold text-slate-900 text-sm">Contrato de Adhesión al Fideicomiso</h4>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-50 text-purple-700">
              {stageBank.fideicomisoName}
            </span>
          </div>

          <p className="text-xs text-slate-600">
            Contrato de Adhesión y Aporte de Flujos Mercantiles al patrimonio autónomo 
            administrado por la Fiduciaria para la Urbanización CostaSol - Etapa {quotation.stage}.
          </p>

          <div className="flex items-center gap-2 pt-2">
            <button
              onClick={() => onOpenDigitalForm('MINUTA_ADHESION_FIDEICOMISO')}
              className="px-3.5 py-2 bg-purple-800 hover:bg-purple-900 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition"
            >
              <PenTool className="w-3.5 h-3.5" /> Ver Minuta Adhesión
            </button>
            {!legal.minutaPromesaGenerated && (
              <button
                onClick={() => approveFideicomiso(activeCase.id)}
                className="px-3.5 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition"
              >
                Aprobar Fideicomiso
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Breakdown of Notarial Expenses Standard */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b pb-3">
          <div>
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-emerald-800" />
              Desglose y Estándar de Gastos Notariales (Cantón Guayaquil)
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">
              Tarifas arancelarias oficiales para protocolización y reconocimiento de firmas ante Notaría.
            </p>
          </div>
          <span className="text-sm font-extrabold text-emerald-900">
            Total Aranceles: ${totalNotaryExpenses.toFixed(2)} USD
          </span>
        </div>

        <div className="border border-slate-200 rounded-lg overflow-hidden">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-600 font-semibold uppercase text-[10px]">
              <tr>
                <th className="p-2.5">Rubro / Diligencia Notarial</th>
                <th className="p-2.5 text-right">Valor Oficial (USD)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {notaryBreakdown.map((item, index) => (
                <tr key={index} className="hover:bg-slate-50">
                  <td className="p-2.5 text-slate-800 font-medium">{item.concept}</td>
                  <td className="p-2.5 text-right font-bold text-slate-900">${item.amount.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Registration of Notarized Deed & Estimated Delivery Date (The Trigger for Automatic Works Dates!) */}
      <div className="bg-gradient-to-br from-slate-50 to-emerald-50/40 border border-emerald-300 rounded-xl p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-emerald-200 pb-3">
          <div>
            <h4 className="font-bold text-emerald-950 text-sm flex items-center gap-2">
              <Calendar className="w-4 h-4 text-emerald-800" />
              Paso 1: Asistente Legal - Cargar Promesa Notarizada & Registrar Fecha Estimada de Entrega
            </h4>
            <p className="text-xs text-emerald-800/80 mt-0.5">
              Esta fecha activa automáticamente el motor de fechas del sistema (Fecha Meta -45 días, 1era Precalificación -15m/-11m, Validación -6m).
            </p>
          </div>
          {legal.registeredDeliveryDate && (
            <span className="text-xs font-bold bg-emerald-100 text-emerald-900 px-3 py-1 rounded-full border border-emerald-300">
              Registrado: {legal.registeredDeliveryDate}
            </span>
          )}
        </div>

        <form onSubmit={handleRegisterNotarizedDeed} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
          <div>
            <label className="text-xs font-bold text-slate-800 block mb-1">
              Fecha Estimada de Entrega del Bien (Vencimiento última proforma):
            </label>
            <input
              type="date"
              value={deliveryDateInput}
              onChange={(e) => setDeliveryDateInput(e.target.value)}
              required
              className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-emerald-600 shadow-2xs"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-800 block mb-1">
              Total Gastos Notariales Facturados ($ USD):
            </label>
            <input
              type="number"
              step="0.01"
              value={notaryFeeInput}
              onChange={(e) => setNotaryFeeInput(parseFloat(e.target.value) || 0)}
              required
              className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-emerald-600 shadow-2xs"
            />
          </div>

          <div>
            <button
              type="submit"
              className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition"
            >
              <Upload className="w-3.5 h-3.5" /> Protocolizar Promesa & Calcular Cronograma
            </button>
          </div>

          <div className="sm:col-span-3 pt-2">
            <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-700">
              <input
                type="checkbox"
                checked={originalDocsDelivered}
                onChange={(e) => setOriginalDocsDelivered(e.target.checked)}
                className="rounded text-emerald-700 focus:ring-emerald-500"
              />
              <span className="font-medium">
                ¿Se entregó la documentación original al Fideicomiso Mercantil CostaSol? (Obligatorio para archivo definitivo)
              </span>
            </label>
          </div>
        </form>
      </div>
    </div>
  );
};
