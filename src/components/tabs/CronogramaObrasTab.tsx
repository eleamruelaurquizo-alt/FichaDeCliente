import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Calendar, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Bell, 
  FileText, 
  Upload, 
  Building2, 
  DollarSign, 
  ShieldCheck, 
  XCircle,
  HelpCircle
} from 'lucide-react';

export const CronogramaObrasTab: React.FC = () => {
  const { 
    activeCase, 
    currentRole, 
    approveFirstPreCalific, 
    uploadConstructionPlans, 
    markLicitacionReady, 
    approveSecondPreCalific, 
    approveFinancieroConstruccion 
  } = useApp();

  const { customer, quotation, works, design } = activeCase;
  const [recomNote, setRecomNote] = useState('Revisión Equifax favorable. Cumple con endeudamiento bancario.');

  return (
    <div className="space-y-6">
      {/* Automated Dates Header Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b pb-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-800 to-indigo-900 text-white flex items-center justify-center shadow-md">
              <Calendar className="w-6 h-6 text-purple-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900">
                  Motor de Fechas & Cronograma Automatizado
                </h3>
                <span className="text-[11px] bg-purple-100 text-purple-800 font-bold px-2.5 py-0.5 rounded-full">
                  Tipo: {quotation.propertyType}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Cálculos paramétricos generados a partir de la Fecha Estimada de Entrega registrada en la Promesa Notarizada.
              </p>
            </div>
          </div>

          {works.isFofisAlertTriggered && (
            <div className="bg-rose-50 border border-rose-300 rounded-xl p-3 flex items-center gap-2.5 text-rose-900">
              <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
              <div className="text-xs">
                <strong className="block font-bold">¡ALERTA FOFIS MANUAL! (&lt; 12 Meses)</strong>
                <span>Fecha Meta inferior a 12 meses. Analista de Crédito debe activar manualmente en el mes en curso.</span>
              </div>
            </div>
          )}
        </div>

        {/* 4 Core Automated Calculated Dates */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">
              1. Fecha Estimada Entrega
            </span>
            <span className="text-lg font-black text-slate-900 block mt-1">
              {works.fechaEstimadaEntrega || 'No Registrada'}
            </span>
            <span className="text-[11px] text-slate-500 mt-1 block">
              Vencimiento última proforma
            </span>
          </div>

          <div className="p-4 rounded-xl bg-purple-50/60 border border-purple-200">
            <span className="text-[10px] text-purple-700 uppercase tracking-wider block font-bold">
              2. Fecha Meta del Bien
            </span>
            <span className="text-lg font-black text-purple-900 block mt-1">
              {works.fechaMetaBien || 'Auto'}
            </span>
            <span className="text-[11px] text-purple-700 mt-1 block font-medium">
              Entrega menos 45 días
            </span>
          </div>

          <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200">
            <span className="text-[10px] text-blue-700 uppercase tracking-wider block font-bold">
              3. 1era Pre-Calificación
            </span>
            <span className="text-lg font-black text-blue-900 block mt-1">
              {works.fechaPrimeraPreCalificacion || 'Auto'}
            </span>
            <span className="text-[11px] text-blue-700 mt-1 block font-medium">
              Meta menos {quotation.propertyType === 'Terreno' ? '11' : '15'} meses
            </span>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200">
            <span className="text-[10px] text-emerald-700 uppercase tracking-wider block font-bold">
              4. Validación de Crédito
            </span>
            <span className="text-lg font-black text-emerald-900 block mt-1">
              {works.fechaValidacionCredito || 'Auto'}
            </span>
            <span className="text-[11px] text-emerald-700 mt-1 block font-medium">
              Meta menos 6 meses
            </span>
          </div>
        </div>
      </div>

      {/* Step by Step Execution Chain */}
      <div className="space-y-4">
        {/* Step 5 & 6: 1era Pre-Calificación al Cliente */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b pb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-800 text-white flex items-center justify-center text-xs font-bold">
                1
              </span>
              <h4 className="font-bold text-slate-900 text-sm">
                1era Pre-Calificación al Cliente (Analista de Crédito y Cobranza)
              </h4>
            </div>
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
              works.primeraPreCalificacionStatus === 'APROBADA'
                ? 'bg-emerald-100 text-emerald-800'
                : works.primeraPreCalificacionStatus === 'RECHAZADA'
                ? 'bg-rose-100 text-rose-800'
                : 'bg-amber-100 text-amber-800'
            }`}>
              {works.primeraPreCalificacionStatus}
            </span>
          </div>

          <p className="text-xs text-slate-600">
            La Analista revisa el historial crediticio en <strong>Equifax</strong> y adjunta la <strong>Carta de recomendación</strong> externa (Word). 
            Filtrado automático por clientes del mes en curso y pendientes anteriores.
          </p>

          {works.primeraPreCalificacionStatus === 'PENDIENTE' ? (
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200">
              <div className="text-xs text-slate-600">
                Score Equifax: <strong>{activeCase.equifax.score} pts ({activeCase.equifax.category})</strong>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => approveFirstPreCalific(activeCase.id, false, recomNote)}
                  className="px-3 py-1.5 bg-rose-700 hover:bg-rose-800 text-white rounded text-xs font-semibold flex items-center gap-1 transition"
                >
                  <XCircle className="w-3.5 h-3.5" /> Rechazar (Enviar a Seguimiento)
                </button>
                <button
                  onClick={() => approveFirstPreCalific(activeCase.id, true, recomNote)}
                  className="px-3.5 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded text-xs font-semibold flex items-center gap-1 transition"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Aprobar 1era Pre-Calificación
                </button>
              </div>
            </div>
          ) : (
            <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 text-xs text-emerald-900 flex items-center justify-between">
              <span>
                1era Pre-Calificación registrada el <strong>{works.primeraPreCalificacionDate}</strong> • Carta de recomendación adjunta.
              </span>
              <span className="font-bold text-emerald-700">Completado</span>
            </div>
          )}
        </div>

        {/* Step 9 & 10: Planos para Construcción & Licitación */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b pb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-indigo-800 text-white flex items-center justify-center text-xs font-bold">
                2
              </span>
              <h4 className="font-bold text-slate-900 text-sm">
                Elaboración de Planos & Licitación (Jefe de Diseño & Gerente de Proyectos)
              </h4>
            </div>
            <span className="text-[11px] bg-indigo-50 text-indigo-800 font-bold px-2 py-0.5 rounded border border-indigo-200">
              Plazo Máximo: 3 Meses
            </span>
          </div>

          <p className="text-xs text-slate-600">
            Jefe de Diseño elabora planos constructivos definitivos y remite a Presupuestos. 
            El Gerente de Proyectos marca que el equipo está <em>"Listo para contratar"</em>.
          </p>

          <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3 rounded-lg border border-slate-200">
            <div>
              <span className="text-slate-500 block">Planos Constructivos:</span>
              <strong className={design.planosConstruccionStatus === 'CARGADO' ? 'text-emerald-700' : 'text-slate-700'}>
                {design.planosConstruccionStatus === 'CARGADO' ? '✅ Cargados en sistema' : 'Pendientes'}
              </strong>
            </div>
            <div>
              <span className="text-slate-500 block">Estado Licitación:</span>
              <strong className={design.licitacionStatus === 'LISTA_PARA_CONTRATAR' ? 'text-emerald-700' : 'text-slate-700'}>
                {design.licitacionStatus}
              </strong>
            </div>
          </div>
        </div>

        {/* Step 12 & 13: 2da Pre-Calificación al Cliente */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b pb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-800 text-white flex items-center justify-center text-xs font-bold">
                3
              </span>
              <h4 className="font-bold text-slate-900 text-sm">
                2da Pre-Calificación al Cliente (Analista de Crédito y Cobranza)
              </h4>
            </div>
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
              works.segundaPreCalificacionStatus === 'APROBADA'
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-amber-100 text-amber-800'
            }`}>
              {works.segundaPreCalificacionStatus}
            </span>
          </div>

          <p className="text-xs text-slate-600">
            Revisión crediticia actualizada previo a la contratación final. Al aprobarse, se transfiere automáticamente 
            al Gerente Financiero Administrativo para la confirmación de inicio de construcción (Plazo máx: 15 días).
          </p>

          {works.segundaPreCalificacionStatus === 'PENDIENTE' ? (
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => approveSecondPreCalific(activeCase.id, true)}
                className="px-3.5 py-1.5 bg-blue-800 hover:bg-blue-900 text-white rounded text-xs font-semibold flex items-center gap-1 transition"
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> Aprobar 2da Pre-Calificación Equifax
              </button>
            </div>
          ) : (
            <div className="p-2.5 bg-emerald-50 rounded border border-emerald-200 text-xs text-emerald-800 font-medium">
              2da Pre-calificación aprobada el {works.segundaPreCalificacionDate}.
            </div>
          )}
        </div>

        {/* Step 16 & 17: Aprobación Financiera para Inicio de Construcción */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b pb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-teal-800 text-white flex items-center justify-center text-xs font-bold">
                4
              </span>
              <h4 className="font-bold text-slate-900 text-sm">
                Aprobación Financiera para Inicio de Construcción (Gerente Financiero Administrativo)
              </h4>
            </div>
            <span className="text-[10px] bg-teal-100 text-teal-800 font-bold px-2 py-0.5 rounded border border-teal-200">
              SLA: Máx 15 Días
            </span>
          </div>

          <p className="text-xs text-slate-600">
            ¿Se procede con el inicio de Construcción? Al confirmar <strong>SÍ</strong>, el sistema notifica por correo 
            al Jefe de Diseño, Jefe de Presupuestos y Gerente de Proyectos, e incorpora al cliente a la Validación de Crédito final.
          </p>

          {works.gerenteFinancieroAprobacion === 'PENDIENTE' ? (
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => approveFinancieroConstruccion(activeCase.id, false)}
                className="px-3 py-1.5 bg-rose-700 text-white rounded text-xs font-semibold"
              >
                No Proceder
              </button>
              <button
                onClick={() => approveFinancieroConstruccion(activeCase.id, true)}
                className="px-4 py-1.5 bg-teal-800 hover:bg-teal-900 text-white rounded text-xs font-bold shadow-xs transition"
              >
                Sí, Autorizar Inicio de Construcción
              </button>
            </div>
          ) : (
            <div className="p-3 bg-teal-50 rounded-lg border border-teal-200 text-xs text-teal-900 font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-teal-700" />
              Inicio de construcción autorizado por Gerencia Financiera. Notificaciones despachadas a Proyectos.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
