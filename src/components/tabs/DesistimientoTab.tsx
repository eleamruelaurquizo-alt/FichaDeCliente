import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DesistimientoData, DocumentItem } from '../../types';
import { 
  AlertOctagon, 
  DollarSign, 
  RefreshCw, 
  FileText, 
  CheckCircle2, 
  Send, 
  Calculator, 
  HelpCircle, 
  Building2, 
  PenTool, 
  ShieldAlert, 
  Upload, 
  ArrowRight,
  TrendingDown,
  Mail
} from 'lucide-react';

interface DesistimientoTabProps {
  onOpenDigitalForm: (formType: NonNullable<DocumentItem['digitalFormType']>) => void;
}

export const DesistimientoTab: React.FC<DesistimientoTabProps> = ({ onOpenDigitalForm }) => {
  const { 
    activeCase, 
    currentRole, 
    financeSettings, 
    initiateDesistimiento, 
    updateDesistimientoData, 
    finalizeDesistimientoRefund, 
    sendUnilateralDefaultWarning 
  } = useApp();

  const { customer, quotation, desistimiento, legal } = activeCase;

  const [activeCaseType, setActiveCaseType] = useState<'CASO_1' | 'CASO_2' | 'CASO_3'>(
    desistimiento.caseType || (legal.notarizedDeedStatus === 'NOTARIZADO' ? 'CASO_2' : 'CASO_1')
  );

  const [reasonInput, setReasonInput] = useState(desistimiento.reason || 'Dificultades de liquidez y motivos familiares imprevistos.');
  const [tentativeDaysInput, setTentativeDaysInput] = useState(desistimiento.tentativeRefundDays || 15);
  const [refundTimingInput, setRefundTimingInput] = useState(desistimiento.refundTimingType || 'AL_COMERCIALIZAR_PROPIEDAD');

  // Simulator parameters for Case 2
  const [simDaysSincePromise, setSimDaysSincePromise] = useState(desistimiento.daysSincePromise || 45);
  const [simConstructionStarted, setSimConstructionStarted] = useState(desistimiento.constructionStarted || false);

  // Dynamic calculation for Case 2 penalty
  const calculatePenaltyRate = (days: number, construction: boolean) => {
    if (construction) return financeSettings.case2PenaltyDuringConstruction; // 20%
    if (days > 90) return financeSettings.case2PenaltyAfter90dNoConstruction; // 10%
    return financeSettings.case2PenaltyBefore90dNoConstruction; // 5%
  };

  const calculatedPenaltyPercent = calculatePenaltyRate(simDaysSincePromise, simConstructionStarted);
  const simulatedPenaltyAmount = (quotation.finalSalePrice * calculatedPenaltyPercent) / 100;
  const installmentsPaid = desistimiento.installmentsPaidTotal || (quotation.reservationAmount + 17290.71);
  const estimatedRefundAmount = Math.max(0, installmentsPaid - simulatedPenaltyAmount);

  const handleStartProcess = () => {
    initiateDesistimiento(activeCase.id, activeCaseType, reasonInput);
  };

  const handleUpdateCase2Sim = () => {
    updateDesistimientoData(activeCase.id, {
      daysSincePromise: simDaysSincePromise,
      constructionStarted: simConstructionStarted,
      penaltyPercentageConfigured: calculatedPenaltyPercent,
      penaltyAmountCalculated: simulatedPenaltyAmount,
      finalRefundEstimated: estimatedRefundAmount,
      refundTimingType: refundTimingInput,
    });
    alert('Simulación de penalización guardada en el expediente.');
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-700 to-red-950 text-white flex items-center justify-center shadow-md">
              <AlertOctagon className="w-6 h-6 text-rose-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900">
                  Módulo de Gestión de Desistimientos & Resciliaciones
                </h3>
                <span className="text-[11px] bg-rose-100 text-rose-800 font-bold px-2.5 py-0.5 rounded-full">
                  Urbanización CostaSol
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Protocolo estandarizado para desvinculación, renegociación comercial, penalizaciones y liberación de inventario.
              </p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Estado de Desistimiento</span>
            <span className={`text-xs font-bold px-3 py-1 rounded-full inline-block mt-0.5 ${
              desistimiento.status === 'TERMINADO_PAGADO'
                ? 'bg-slate-900 text-white'
                : desistimiento.status !== 'NINGUNO'
                ? 'bg-rose-100 text-rose-800 border border-rose-300'
                : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
            }`}>
              {desistimiento.status === 'NINGUNO' ? 'CLIENTE ACTIVO EN VENTA' : desistimiento.status}
            </span>
          </div>
        </div>

        {/* 3 Cases Selector Tabs */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            onClick={() => setActiveCaseType('CASO_1')}
            className={`p-3.5 rounded-xl border text-left transition ${
              activeCaseType === 'CASO_1'
                ? 'bg-rose-50 border-rose-400 text-rose-950 ring-2 ring-rose-200 shadow-xs'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-xs">CASO 1: En Reserva</span>
              <span className="text-[10px] font-semibold bg-rose-100 text-rose-800 px-1.5 py-0.5 rounded">Full Kit 1</span>
            </div>
            <p className="text-[11px] text-slate-500">
              Solo pagó reserva (${quotation.reservationAmount.toLocaleString()}). Devolución íntegra, liberación de ubicación y mensaje automático.
            </p>
          </button>

          <button
            onClick={() => setActiveCaseType('CASO_2')}
            className={`p-3.5 rounded-xl border text-left transition ${
              activeCaseType === 'CASO_2'
                ? 'bg-rose-50 border-rose-400 text-rose-950 ring-2 ring-rose-200 shadow-xs'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-xs">CASO 2: Promesa Firmada</span>
              <span className="text-[10px] font-semibold bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">Con Cuotas</span>
            </div>
            <p className="text-[11px] text-slate-500">
              Tiene promesa firmada. Simulador de penalizaciones, renegociación comercial y Minuta de Restitución de Fideicomiso.
            </p>
          </button>

          <button
            onClick={() => setActiveCaseType('CASO_3')}
            className={`p-3.5 rounded-xl border text-left transition ${
              activeCaseType === 'CASO_3'
                ? 'bg-rose-50 border-rose-400 text-rose-950 ring-2 ring-rose-200 shadow-xs'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-xs">CASO 3: Mora Reiterada</span>
              <span className="text-[10px] font-semibold bg-red-100 text-red-800 px-1.5 py-0.5 rounded">Unilateral</span>
            </div>
            <p className="text-[11px] text-slate-500">
              Falta de pago y sin respuesta a cobranza. Radar de riesgo comercial y comunicado oficial de terminación unilateral.
            </p>
          </button>
        </div>
      </div>

      {/* CASO 1 SPECIFIC WORKFLOW */}
      {activeCaseType === 'CASO_1' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
          <div className="border-b pb-4">
            <h4 className="font-bold text-slate-900 text-sm">
              Procedimiento para Caso 1: Desistimiento en Etapa de Reserva
            </h4>
            <p className="text-xs text-slate-500 mt-1">
              El cliente solo abonó la reserva ({quotation.reservationPaymentMethod} por ${quotation.reservationAmount.toLocaleString()}) 
              y entregó Full Kit 1.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Valor a Devolver:</span>
              <strong className="text-xl font-black text-emerald-900 block mt-1">
                ${quotation.reservationAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD
              </strong>
              <span className="text-[11px] text-slate-500 mt-1 block">
                100% de la reserva recibida (parametrizable por Financiero).
              </span>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Plazo Máximo SLA Comercial:</span>
              <strong className="text-xl font-black text-slate-900 block mt-1">
                {financeSettings.case1RefundSlaDays} Días
              </strong>
              <span className="text-[11px] text-slate-500 mt-1 block">
                Financiero define días tentativos de entrega del cheque.
              </span>
            </div>

            <div className="p-4 bg-emerald-50/60 rounded-xl border border-emerald-200">
              <span className="text-emerald-800 block text-[10px] uppercase font-bold">Inventario de Ventas:</span>
              <strong className="text-base font-bold text-emerald-950 block mt-1">
                {desistimiento.inventoryLotReleased ? '✅ Ubicación Liberada' : 'Reservada actualmente'}
              </strong>
              <span className="text-[11px] text-emerald-700 mt-1 block">
                Liberar solar {quotation.solar} ({quotation.stage}) para nueva venta.
              </span>
            </div>
          </div>

          {/* Action triggers */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
            <span className="font-bold text-slate-900 text-xs block">
              Registro Financiero & Emisión de Mensaje Automático:
            </span>
            <p className="text-xs text-slate-600">
              Al confirmar la devolución en sistema, se envía automáticamente el comunicado con copia al Ejecutivo Comercial ({quotation.advisorName}) y Gerente Comercial:
            </p>
            <div className="p-3 bg-white rounded border border-slate-200 text-xs text-slate-700 italic font-serif">
              "Estimado/a {customer.fullName}: Esperamos que más adelante podamos retomar su sueño habitacional en CostaSol. Adjuntamos comprobante de egreso. Por favor acérquese a retirar el cheque en oficinas centrales. Agradecemos por su confianza depositada."
            </div>

            <div className="flex justify-end gap-2 pt-2">
              {!desistimiento.inventoryLotReleased && (
                <button
                  onClick={() => updateDesistimientoData(activeCase.id, { inventoryLotReleased: true })}
                  className="px-4 py-2 bg-blue-800 hover:bg-blue-900 text-white rounded-lg text-xs font-semibold shadow-xs transition"
                >
                  Liberar Ubicación {quotation.unitCode} para Ventas
                </button>
              )}

              {desistimiento.status !== 'TERMINADO_PAGADO' ? (
                <button
                  onClick={() => finalizeDesistimientoRefund(activeCase.id)}
                  className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-bold shadow-xs transition flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" /> Registrar Devolución Lista & Despachar Mensaje
                </button>
              ) : (
                <span className="text-xs font-bold text-emerald-800 flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded border border-emerald-300">
                  <CheckCircle2 className="w-4 h-4" /> Devolución finalizada y comprobante emitido
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* CASO 2 SPECIFIC WORKFLOW (SIMULATOR + RENEGOTIATION + MINUTA RESTITUCION) */}
      {activeCaseType === 'CASO_2' && (
        <div className="space-y-6">
          {/* Simulator & Negotiation Wizard */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Calculator className="w-4 h-4 text-emerald-800" />
                  Simulador Interactivo de Penalizaciones (Cláusula Sexta del Contrato Notarial)
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Herramienta de simulación para que el Asesor Comercial evalúe opciones de renegociación antes del desistimiento definitivo.
                </p>
              </div>
            </div>

            {/* Matrix Parameters Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Días desde firma de Promesa:</label>
                <input
                  type="number"
                  value={simDaysSincePromise}
                  onChange={(e) => setSimDaysSincePromise(parseInt(e.target.value) || 0)}
                  className="w-full bg-white border border-slate-300 rounded px-3 py-1.5 text-xs text-slate-800"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">
                  &lt; 90 días = {financeSettings.case2PenaltyBefore90dNoConstruction}% | &gt; 90 días = {financeSettings.case2PenaltyAfter90dNoConstruction}%
                </span>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">¿Se ha iniciado la Construcción?:</label>
                <select
                  value={simConstructionStarted ? 'SI' : 'NO'}
                  onChange={(e) => setSimConstructionStarted(e.target.value === 'SI')}
                  className="w-full bg-white border border-slate-300 rounded px-3 py-1.5 text-xs text-slate-800"
                >
                  <option value="NO">No Iniciada</option>
                  <option value="SI">Sí, Obra en Ejecución ({financeSettings.case2PenaltyDuringConstruction}%)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Momento de Devolución:</label>
                <select
                  value={refundTimingInput}
                  onChange={(e) => setRefundTimingInput(e.target.value as any)}
                  className="w-full bg-white border border-slate-300 rounded px-3 py-1.5 text-xs text-slate-800"
                >
                  <option value="AL_COMERCIALIZAR_PROPIEDAD">Al comercializar la propiedad (escritura inscrita)</option>
                  <option value="AL_REGULARIZAR">Al regularizar trámite de resciliación</option>
                </select>
              </div>
            </div>

            {/* Results calculated */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
              <div className="p-3 bg-white rounded-lg border border-slate-200 shadow-2xs">
                <span className="text-slate-400 block text-[10px] uppercase">Aportes Realizados:</span>
                <strong className="text-base font-bold text-slate-900 block mt-0.5">
                  ${installmentsPaid.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </strong>
              </div>

              <div className="p-3 bg-rose-50 rounded-lg border border-rose-200 shadow-2xs">
                <span className="text-rose-800 block text-[10px] uppercase font-bold">
                  Penalidad ({calculatedPenaltyPercent}% del Inmueble):
                </span>
                <strong className="text-base font-black text-rose-900 block mt-0.5">
                  -${simulatedPenaltyAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </strong>
              </div>

              <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 shadow-2xs sm:col-span-2">
                <span className="text-emerald-800 block text-[10px] uppercase font-bold">
                  Saldo Estimado a Devolver al Cliente:
                </span>
                <strong className="text-lg font-black text-emerald-950 block mt-0.5">
                  ${estimatedRefundAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD
                </strong>
                <span className="text-[10px] text-emerald-700 block mt-0.5">
                  Valores referenciales sujetos a confirmación de Gerencia Financiera.
                </span>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={handleUpdateCase2Sim}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold shadow-xs transition"
              >
                Actualizar Liquidación en Expediente
              </button>
            </div>
          </div>

          {/* Alternative: Renegotiation & Property Swap */}
          <div className="bg-amber-50/70 border border-amber-300 rounded-xl p-6 shadow-xs space-y-4">
            <h4 className="font-bold text-amber-950 text-sm flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-amber-800" />
              Opciones de Retención & Renegociación Comercial
            </h4>
            <p className="text-xs text-amber-900 leading-relaxed">
              El ejecutivo comercial tiene la oportunidad de renegociar con el cliente para que permanezca en el proyecto, 
              revisando el plan de pagos (cuotas más bajas a mayor plazo) o cambiando a un tipo de propiedad diferente 
              (por ejemplo de Casa a Departamento o a otra etapa con entrega más lejana).
            </p>
            <div className="flex items-center gap-3 pt-1">
              <button
                onClick={() => alert('Abriendo Cotizador CostaSol para estructurar nueva propuesta comercial renegociada...')}
                className="px-4 py-2 bg-amber-800 hover:bg-amber-900 text-white rounded-lg text-xs font-bold transition shadow-xs"
              >
                Generar Nueva Cotización / Cambio de Unidad
              </button>
              <span className="text-xs text-amber-800">
                (Si está dentro de parámetros avanza normal; si excede, va a aprobación de Gerencia Financiera y General).
              </span>
            </div>
          </div>

          {/* Minuta de Restitución y Resciliación */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-800" />
                  Instrumentos de Resciliación Legal
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Carta formal de desistimiento y Minuta de Contrato de Restitución y Terminación del Fideicomiso Mercantil CostaSol.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
                <strong className="text-xs text-slate-900 block">1. Carta de Desistimiento del Cliente</strong>
                <p className="text-[11px] text-slate-600">
                  Formato estándar que el cliente puede ir llenando en el sistema o imprimir para firmar manualmente.
                </p>
                <button
                  onClick={() => onOpenDigitalForm('CARTA_DESISTIMIENTO')}
                  className="w-full py-2 bg-slate-800 hover:bg-slate-900 text-white rounded text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                >
                  <PenTool className="w-3.5 h-3.5" /> Ver Formato Carta de Desistimiento
                </button>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
                <strong className="text-xs text-slate-900 block">2. Minuta de Contrato de Restitución (Fideicomiso)</strong>
                <p className="text-[11px] text-slate-600">
                  Minuta oficial que revisa Legal, se firma con el cliente y se notariza en la Notaría 81a para liberar el bien.
                </p>
                <button
                  onClick={() => onOpenDigitalForm('MINUTA_RESTITUCION')}
                  className="w-full py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                >
                  <PenTool className="w-3.5 h-3.5" /> Ver Minuta de Restitución & Resciliación
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CASO 3 SPECIFIC WORKFLOW (MORA REITERADA & UNILATERAL RADAR) */}
      {activeCaseType === 'CASO_3' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
          <div className="border-b pb-4">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-rose-600" />
              Caso 3: Radar de Riesgo de Desistimiento Unilateral por Falta de Pagos
            </h4>
            <p className="text-xs text-slate-500 mt-1">
              Anticipación para el equipo Comercial y Cobranzas: Identificación de clientes en mora reiterada para prever liberación y re-venta de unidades.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Umbral de Cuotas en Mora:</span>
              <strong className="text-xl font-black text-rose-800 block mt-1">
                {financeSettings.case3OverdueInstallmentsThreshold} Cuotas
              </strong>
              <span className="text-[11px] text-slate-500 mt-1 block">
                Configurado por Gerencia Financiera.
              </span>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Estado del Cliente Actual:</span>
              <strong className="text-base font-bold text-slate-900 block mt-1">
                {activeCase.quotation.installmentsSchedule.filter(i => i.status === 'EN_MORA').length} Cuotas en Mora
              </strong>
              <span className="text-[11px] text-slate-500 mt-1 block">
                {activeCase.quotation.installmentsSchedule.filter(i => i.status === 'EN_MORA').length >= financeSettings.case3OverdueInstallmentsThreshold
                  ? '⚠️ En riesgo inminente de terminación unilateral'
                  : 'Dentro del rango de tolerancia'}
              </span>
            </div>

            <div className="p-4 bg-rose-50/60 rounded-xl border border-rose-200">
              <span className="text-rose-800 block text-[10px] uppercase font-bold">Comunicado Oficial:</span>
              <strong className="text-base font-bold text-rose-950 block mt-1">
                {desistimiento.warningNoticeSent ? `Enviado el ${desistimiento.warningNoticeDate}` : 'No Despachado'}
              </strong>
              <span className="text-[11px] text-rose-700 mt-1 block">
                Notificación de caducidad por mora.
              </span>
            </div>
          </div>

          {/* Action button */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between flex-wrap gap-3">
            <div>
              <span className="text-xs font-bold text-slate-900 block">
                Emitir Comunicado Oficial de Terminación Unilateral
              </span>
              <span className="text-[11px] text-slate-500">
                Notifica al cliente, a Cobranzas y alerta a Ventas para alistar prospectos para el bien {quotation.unitCode}.
              </span>
            </div>

            <button
              onClick={() => sendUnilateralDefaultWarning(activeCase.id)}
              className="px-4 py-2 bg-rose-800 hover:bg-rose-900 text-white rounded-lg text-xs font-bold shadow-xs transition flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" /> Despachar Notificación Formal de Terminación
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
