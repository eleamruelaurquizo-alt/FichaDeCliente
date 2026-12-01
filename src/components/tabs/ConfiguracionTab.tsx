import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Sliders, 
  Save, 
  RotateCcw, 
  DollarSign, 
  Clock, 
  Shield, 
  Scale, 
  CheckCircle2 
} from 'lucide-react';

export const ConfiguracionTab: React.FC = () => {
  const { financeSettings, updateFinanceSettings } = useApp();
  const [formData, setFormData] = useState(financeSettings);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateFinanceSettings(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between border-b pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-teal-800 text-white flex items-center justify-center">
            <Sliders className="w-5 h-5 text-teal-200" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Parámetros Operativos & Políticas Financieras CostaSol
            </h3>
            <p className="text-xs text-slate-500">
              Configuración corporativa para umbrales de Buró, penalizaciones de desistimiento y tiempos de acabados.
            </p>
          </div>
        </div>

        {savedSuccess && (
          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-300 flex items-center gap-1.5 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Parámetros Guardados
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Equifax Threshold */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
          <h4 className="font-bold text-slate-900 text-xs flex items-center gap-2">
            <Shield className="w-4 h-4 text-blue-700" />
            1. Buró Crediticio (Equifax) - Umbral de Derivación Comercial
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-700 block font-medium mb-1">
                Score Mínimo para Aprobación Directa (Puntos):
              </label>
              <input
                type="number"
                value={formData.minEquifaxScore}
                onChange={(e) => setFormData({ ...formData, minEquifaxScore: parseInt(e.target.value) || 600 })}
                className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-xs font-bold text-slate-900"
              />
              <span className="text-[10px] text-slate-500 mt-1 block">
                Por debajo de este puntaje (ej. 600), Comercial debe derivar obligatoriamente a Crédito y Cobranza para coordinar Carta Compromiso.
              </span>
            </div>
          </div>
        </div>

        {/* Penalties Matrix */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
          <h4 className="font-bold text-slate-900 text-xs flex items-center gap-2">
            <Scale className="w-4 h-4 text-rose-700" />
            2. Matriz Estándar de Penalizaciones por Desistimiento (Caso 2 Promesa)
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="text-[11px] text-slate-700 block font-semibold mb-1">
                Antes 90 días sin obra (%):
              </label>
              <input
                type="number"
                value={formData.case2PenaltyBefore90dNoConstruction}
                onChange={(e) => setFormData({ ...formData, case2PenaltyBefore90dNoConstruction: parseFloat(e.target.value) || 0 })}
                className="w-full bg-white border border-slate-300 rounded px-3 py-1.5 text-xs font-bold text-slate-900"
              />
              <span className="text-[10px] text-slate-500 mt-0.5 block">Estándar: 5%</span>
            </div>

            <div>
              <label className="text-[11px] text-slate-700 block font-semibold mb-1">
                Más de 90 días sin obra (%):
              </label>
              <input
                type="number"
                value={formData.case2PenaltyAfter90dNoConstruction}
                onChange={(e) => setFormData({ ...formData, case2PenaltyAfter90dNoConstruction: parseFloat(e.target.value) || 0 })}
                className="w-full bg-white border border-slate-300 rounded px-3 py-1.5 text-xs font-bold text-slate-900"
              />
              <span className="text-[10px] text-slate-500 mt-0.5 block">Estándar: 10%</span>
            </div>

            <div>
              <label className="text-[11px] text-slate-700 block font-semibold mb-1">
                Obra en Construcción (%):
              </label>
              <input
                type="number"
                value={formData.case2PenaltyDuringConstruction}
                onChange={(e) => setFormData({ ...formData, case2PenaltyDuringConstruction: parseFloat(e.target.value) || 0 })}
                className="w-full bg-white border border-slate-300 rounded px-3 py-1.5 text-xs font-bold text-slate-900"
              />
              <span className="text-[10px] text-slate-500 mt-0.5 block">Estándar: 20%</span>
            </div>

            <div>
              <label className="text-[11px] text-slate-700 block font-semibold mb-1">
                Construcción Culminada (%):
              </label>
              <input
                type="number"
                value={formData.case2PenaltyFinishedConstruction}
                onChange={(e) => setFormData({ ...formData, case2PenaltyFinishedConstruction: parseFloat(e.target.value) || 0 })}
                className="w-full bg-white border border-slate-300 rounded px-3 py-1.5 text-xs font-bold text-slate-900"
              />
              <span className="text-[10px] text-slate-500 mt-0.5 block">Estándar: 25%</span>
            </div>
          </div>
        </div>

        {/* Case 1 and Case 3 Defaults */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
          <h4 className="font-bold text-slate-900 text-xs flex items-center gap-2">
            <Clock className="w-4 h-4 text-emerald-700" />
            3. Devoluciones de Reserva (Caso 1) & Mora Unilateral (Caso 3)
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] text-slate-700 block font-semibold mb-1">
                Devolución Reserva Caso 1 (%):
              </label>
              <input
                type="number"
                value={formData.case1RefundPercentage}
                onChange={(e) => setFormData({ ...formData, case1RefundPercentage: parseFloat(e.target.value) || 100 })}
                className="w-full bg-white border border-slate-300 rounded px-3 py-1.5 text-xs font-bold text-slate-900"
              />
              <span className="text-[10px] text-slate-500 mt-0.5 block">Porcentaje devuelto (100%)</span>
            </div>

            <div>
              <label className="text-[11px] text-slate-700 block font-semibold mb-1">
                SLA Máximo Devolución (Días):
              </label>
              <input
                type="number"
                value={formData.case1RefundSlaDays}
                onChange={(e) => setFormData({ ...formData, case1RefundSlaDays: parseInt(e.target.value) || 30 })}
                className="w-full bg-white border border-slate-300 rounded px-3 py-1.5 text-xs font-bold text-slate-900"
              />
              <span className="text-[10px] text-slate-500 mt-0.5 block">Límite comercial: 30 días</span>
            </div>

            <div>
              <label className="text-[11px] text-slate-700 block font-semibold mb-1">
                Umbral Cuotas en Mora (Caso 3):
              </label>
              <input
                type="number"
                value={formData.case3OverdueInstallmentsThreshold}
                onChange={(e) => setFormData({ ...formData, case3OverdueInstallmentsThreshold: parseInt(e.target.value) || 3 })}
                className="w-full bg-white border border-slate-300 rounded px-3 py-1.5 text-xs font-bold text-slate-900"
              />
              <span className="text-[10px] text-slate-500 mt-0.5 block">Alcanzado activa radar de terminación</span>
            </div>
          </div>
        </div>

        {/* Acabados timing */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
          <h4 className="font-bold text-slate-900 text-xs flex items-center gap-2">
            <Clock className="w-4 h-4 text-purple-700" />
            4. Plazos de Elección y Pago de Acabados (SAC)
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] text-slate-700 block font-semibold mb-1">
                Meses Previos a Entrega para Elección:
              </label>
              <input
                type="number"
                value={formData.acabadosSelectionMonthsPrior}
                onChange={(e) => setFormData({ ...formData, acabadosSelectionMonthsPrior: parseInt(e.target.value) || 18 })}
                className="w-full bg-white border border-slate-300 rounded px-3 py-1.5 text-xs font-bold text-slate-900"
              />
              <span className="text-[10px] text-slate-500 mt-0.5 block">Estándar: 18 meses</span>
            </div>

            <div>
              <label className="text-[11px] text-slate-700 block font-semibold mb-1">
                Meses Previos para Pago de Adicionales:
              </label>
              <input
                type="number"
                value={formData.acabadosPaymentMonthsPrior}
                onChange={(e) => setFormData({ ...formData, acabadosPaymentMonthsPrior: parseInt(e.target.value) || 12 })}
                className="w-full bg-white border border-slate-300 rounded px-3 py-1.5 text-xs font-bold text-slate-900"
              />
              <span className="text-[10px] text-slate-500 mt-0.5 block">Parametrizable: 12 meses</span>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-3">
          <button
            type="submit"
            className="px-6 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold rounded-lg shadow-xs flex items-center gap-2 transition"
          >
            <Save className="w-4 h-4" /> Guardar Todos los Parámetros
          </button>
        </div>
      </form>
    </div>
  );
};
