import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Compass, 
  Upload, 
  CheckCircle2, 
  Clock, 
  FileText, 
  AlertCircle, 
  Send, 
  Building2, 
  Layers, 
  FileCheck2,
  Calendar
} from 'lucide-react';

export const PlanosDisenoTab: React.FC = () => {
  const { 
    activeCase, 
    currentRole, 
    uploadPlanos00, 
    uploadConstructionPlans, 
    markLicitacionReady 
  } = useApp();

  const { quotation, design, works, customer } = activeCase;
  const [architectName, setArchitectName] = useState(design.architectName || 'Arq. Esteban Gallardo');
  const [notesPresupuestos, setNotesPresupuestos] = useState('Se remiten planos de construcción con especificación de ductos hidroneumáticos y mesones Krion.');

  return (
    <div className="space-y-6">
      {/* Overview Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-700 to-purple-900 text-white flex items-center justify-center shadow-md">
              <Compass className="w-6 h-6 text-indigo-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900">
                  Equipo de Diseño, Planos 00 & Licitación de Proyectos
                </h3>
                <span className="text-[11px] bg-indigo-100 text-indigo-800 px-2.5 py-0.5 rounded-full font-bold">
                  {quotation.propertyType}: {quotation.model}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Incorporación técnica de complementos solicitados en cotización. Proceso en paralelo con Fideicomiso.
              </p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Estado Planos 00</span>
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full inline-block mt-0.5 ${
              design.planos00Status === 'CARGADO' || design.planos00Status === 'APROBADO' 
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' 
                : 'bg-amber-100 text-amber-800 border border-amber-300'
            }`}>
              {design.planos00Status}
            </span>
          </div>
        </div>

        {/* Requirements from Quotation to be included in Planos 00 */}
        <div className="mt-5 bg-indigo-50/60 border border-indigo-200 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-indigo-950 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-indigo-800" />
              Complementos y Adicionales a Incluir Obligatoriamente en Planos 00:
            </span>
            <span className="text-xs text-indigo-700 font-semibold">
              Total Adicionales Cotización: ${quotation.customAdditions.reduce((acc, curr) => acc + curr.cost, 0).toLocaleString()}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {quotation.customAdditions.map((item, idx) => (
              <div key={idx} className="p-3 bg-white rounded-lg border border-indigo-100 flex items-start justify-between gap-2 shadow-2xs">
                <div>
                  <strong className="text-slate-900 block">{item.name}</strong>
                  {item.notes && <p className="text-[11px] text-slate-500 mt-0.5">{item.notes}</p>}
                </div>
                <span className="font-bold text-emerald-800 whitespace-nowrap">${item.cost.toLocaleString()}</span>
              </div>
            ))}
            {quotation.customAdditions.length === 0 && (
              <p className="text-xs text-slate-500 italic p-2">Sin modificaciones especiales en la proforma inicial.</p>
            )}
          </div>
        </div>
      </div>

      {/* Action 1: Carga de Planos 00 */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b pb-3">
          <div>
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-800" />
              1. Carga de Planos 00 (Fase Preventa / Fideicomiso)
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">
              Elaborado por Diseño con los planos arquitectónicos 00 que se adjuntarán como Anexo a la Minuta de Promesa.
            </p>
          </div>
          {design.planos00Date && (
            <span className="text-xs text-slate-500 font-medium">
              Cargado: <strong>{design.planos00Date}</strong>
            </span>
          )}
        </div>

        {design.planos00Status !== 'CARGADO' && design.planos00Status !== 'APROBADO' ? (
          <div className="bg-slate-50 rounded-xl p-5 border border-dashed border-slate-300 text-center space-y-3">
            <Compass className="w-8 h-8 text-slate-400 mx-auto" />
            <div className="max-w-md mx-auto">
              <p className="text-xs font-semibold text-slate-800">
                Subir archivo oficial de Planos 00 (PDF / DWG)
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Verifique que consten las adaptaciones para {quotation.unitCode} ({quotation.stage}).
              </p>
            </div>
            <div className="flex items-center justify-center gap-3 pt-2">
              <input
                type="text"
                value={architectName}
                onChange={(e) => setArchitectName(e.target.value)}
                placeholder="Nombre del Arquitecto Responsable"
                className="bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs text-slate-800 w-64"
              />
              <button
                onClick={() => uploadPlanos00(activeCase.id, architectName)}
                className="px-4 py-2 bg-indigo-800 hover:bg-indigo-900 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs transition"
              >
                <Upload className="w-3.5 h-3.5" /> Adjuntar Planos 00
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-700" />
              <div>
                <span className="font-bold text-xs text-emerald-950 block">
                  Planos 00 Aprobados & Disponibles para Minuta Notarial
                </span>
                <span className="text-[11px] text-emerald-800">
                  Responsable: {design.architectName} • Archivo: plano_00_{quotation.stage.toLowerCase()}_{quotation.solar}.pdf
                </span>
              </div>
            </div>
            <a
              href="#view"
              onClick={(e) => { e.preventDefault(); alert('Visualizando Plano 00 con cotas y áreas habitables.'); }}
              className="px-3 py-1.5 bg-white border border-emerald-300 text-emerald-800 text-xs font-semibold rounded-lg hover:bg-emerald-100 transition"
            >
              Ver Plano 00
            </a>
          </div>
        )}
      </div>

      {/* Action 2: Planos para Construcción & Licitación (SLA Máximo 3 Meses) */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b pb-3">
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Building2 className="w-4 h-4 text-indigo-800" />
                2. Planos para Construcción & Licitación Lista para Contratar
              </h4>
              <span className="text-[10px] bg-purple-100 text-purple-900 font-bold px-2 py-0.5 rounded border border-purple-200">
                SLA Máximo: 3 Meses
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Activado una vez aprobada la 1era Pre-Calificación de Crédito para Casa o Departamento.
            </p>
          </div>

          <div className="text-right">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Estado Licitación</span>
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full inline-block mt-0.5 ${
              design.licitacionStatus === 'LISTA_PARA_CONTRATAR'
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                : 'bg-slate-100 text-slate-700 border border-slate-300'
            }`}>
              {design.licitacionStatus}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Sub-step A: Planos Construccion */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
            <span className="font-bold text-slate-900 text-xs block">
              Paso 9: Jefe de Diseño elabora planos y envía a Presupuestos
            </span>
            <p className="text-[11px] text-slate-600">
              Adjuntar planos constructivos definitivos y constancia de correo remitido a la Gerencia de Presupuestos.
            </p>

            {design.planosConstruccionStatus !== 'CARGADO' ? (
              <button
                onClick={() => uploadConstructionPlans(activeCase.id)}
                className="w-full py-2 bg-indigo-800 hover:bg-indigo-900 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition"
              >
                <Upload className="w-3.5 h-3.5" /> Cargar Planos Construcción y Correo Presupuestos
              </button>
            ) : (
              <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Planos de construcción y correo cargados
              </div>
            )}
          </div>

          {/* Sub-step B: Licitacion lista para contratar */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
            <span className="font-bold text-slate-900 text-xs block">
              Paso 11: Gerente de Proyectos marca "Licitación lista para contratar"
            </span>
            <p className="text-[11px] text-slate-600">
              Al confirmar, el sistema asigna automáticamente a la bandeja de la Analista de Crédito en el paso de 2da Pre-Calificación.
            </p>

            {design.licitacionStatus !== 'LISTA_PARA_CONTRATAR' ? (
              <button
                onClick={() => markLicitacionReady(activeCase.id)}
                disabled={design.planosConstruccionStatus !== 'CARGADO'}
                className="w-full py-2 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition"
              >
                <FileCheck2 className="w-3.5 h-3.5" /> Marcar Licitación Lista para Contratar
              </button>
            ) : (
              <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Listo para contratar (Derivado a 2da Pre-calif.)
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
