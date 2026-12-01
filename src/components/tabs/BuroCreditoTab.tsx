import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Calendar, 
  Clock, 
  UserCheck, 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  Activity,
  ArrowRight,
  PenTool
} from 'lucide-react';

export const BuroCreditoTab: React.FC = () => {
  const { 
    activeCase, 
    currentRole, 
    financeSettings, 
    runEquifaxEvaluation, 
    scheduleCreditMeeting, 
    signCartaCompromiso 
  } = useApp();

  const { customer, quotation, equifax } = activeCase;
  const [selectedSlot, setSelectedSlot] = useState('2026-05-22 15:00');
  const [meetingNotes, setMeetingNotes] = useState('Acuerdo de cancelación de tarjeta Diners en 60 días antes del desembolso hipotecario.');

  const isLowScore = equifax.status === 'CONSULTADO' && equifax.score < financeSettings.minEquifaxScore;

  // Credit team available slots for calendar sharing
  const availableSlots = [
    { date: '2026-05-22 10:00', analyst: 'Ing. Paola Serrano (Analista Crédito Senior)', room: 'Sala Virtual / Presencial Piso 2' },
    { date: '2026-05-22 15:00', analyst: 'Ing. Paola Serrano (Analista Crédito Senior)', room: 'Presencial Edif. CostaSol' },
    { date: '2026-05-23 11:30', analyst: 'Lic. Andrés Villamar (Oficial Crédito)', room: 'Sala Virtual Teams' },
    { date: '2026-05-25 16:00', analyst: 'Ing. Paola Serrano (Analista Crédito Senior)', room: 'Presencial Edif. CostaSol' },
  ];

  return (
    <div className="space-y-6">
      {/* Overview & Equifax Action Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b pb-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-700 to-indigo-900 text-white flex items-center justify-center shadow-md">
              <Activity className="w-6 h-6 text-blue-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900">
                  Revisión Preliminar de Buró Crediticio (Equifax)
                </h3>
                <span className="text-[11px] bg-blue-100 text-blue-800 px-2.5 py-0.5 rounded-full font-bold">
                  Umbral Mínimo: {financeSettings.minEquifaxScore} pts
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Evaluación directa ejecutada por Comercial. Tarea en paralelo que no detiene la recopilación de documentos.
              </p>
            </div>
          </div>

          <button
            onClick={() => runEquifaxEvaluation(activeCase.id)}
            className="px-4 py-2.5 bg-blue-800 hover:bg-blue-900 text-white text-xs font-semibold rounded-lg shadow-xs flex items-center gap-2 transition"
          >
            <ShieldCheck className="w-4 h-4" /> Consultar / Re-evaluar Buró Equifax
          </button>
        </div>

        {/* Score Card Display */}
        {equifax.status === 'CONSULTADO' ? (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Score visual meter */}
            <div className={`p-5 rounded-xl border ${
              isLowScore ? 'bg-amber-50/70 border-amber-300' : 'bg-emerald-50/70 border-emerald-300'
            }`}>
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block">
                Calificación Crediticia
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className={`text-3xl font-black ${isLowScore ? 'text-amber-800' : 'text-emerald-900'}`}>
                  {equifax.score}
                </span>
                <span className="text-xs text-slate-400 font-medium">/ 999 pts</span>
              </div>

              <div className="w-full bg-slate-200 rounded-full h-2 mt-3 overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    isLowScore ? 'bg-amber-500' : 'bg-emerald-600'
                  }`}
                  style={{ width: `${(equifax.score / 999) * 100}%` }}
                ></div>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs font-bold">
                <span className={isLowScore ? 'text-amber-800' : 'text-emerald-800'}>
                  {equifax.category}
                </span>
                <span className="text-[10px] text-slate-500">
                  {isLowScore ? 'Menor a 600' : 'Aprobación Directa'}
                </span>
              </div>
            </div>

            {/* Financial indicators */}
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block">
                Endeudamiento Directo
              </span>
              <span className="text-xl font-bold text-slate-900 block mt-1">
                ${equifax.debtDirectTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
              <span className="text-xs text-slate-500 mt-2 block">
                Sistema Financiero Nacional (Bancos & Tarjetas)
              </span>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block">
                Endeudamiento Indirecto
              </span>
              <span className="text-xl font-bold text-slate-900 block mt-1">
                ${equifax.debtIndirectTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
              <span className="text-xs text-slate-500 mt-2 block">
                Garantías y avales registrados
              </span>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block">
                Historial de Mora
              </span>
              <span className={`text-xl font-bold block mt-1 ${equifax.lateDaysMax > 0 ? 'text-amber-700' : 'text-emerald-700'}`}>
                {equifax.lateDaysMax} días máx.
              </span>
              <span className="text-xs text-slate-500 mt-2 block">
                Evaluado el {equifax.evaluationDate}
              </span>
            </div>
          </div>
        ) : (
          <div className="mt-6 text-center py-8 bg-slate-50 rounded-xl border border-dashed border-slate-300">
            <p className="text-xs text-slate-500">
              El cliente aún no ha sido consultado en Buró Equifax. Haga clic en el botón superior para realizar la revisión preliminar.
            </p>
          </div>
        )}

        {/* Notes from Equifax */}
        {equifax.recommendationNotes && (
          <div className="mt-4 p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700">
            <strong>Dictamen de Buró:</strong> {equifax.recommendationNotes}
          </div>
        )}
      </div>

      {/* Low Score Flow: Shared Calendar & Carta Compromiso */}
      {isLowScore && (
        <div className="bg-amber-50/70 border border-amber-300 rounded-xl p-6 shadow-xs space-y-5">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-600 text-white flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-amber-950 text-sm">
                Derivación a Crédito y Cobranza (Calificación &lt; {financeSettings.minEquifaxScore} pts)
              </h4>
              <p className="text-xs text-amber-900 mt-0.5">
                Dado que el cliente tiene {equifax.score} puntos, Comercial debe agendar una reunión de asesoría crediticia con Crédito y Cobranza. 
                En esa reunión se definen los acuerdos y se genera la <strong>Carta Compromiso</strong> firmada. Esta tarea corre en paralelo.
              </p>
            </div>
          </div>

          {/* Shared Calendar */}
          <div className="bg-white rounded-lg border border-amber-200 p-4">
            <h5 className="font-bold text-slate-900 text-xs flex items-center gap-1.5 mb-3">
              <Calendar className="w-4 h-4 text-emerald-800" />
              Calendario Compartido: Disponibilidad del Equipo de Crédito y Cobranza
            </h5>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {availableSlots.map((slot) => {
                const isSelected = selectedSlot === slot.date;
                return (
                  <div
                    key={slot.date}
                    onClick={() => setSelectedSlot(slot.date)}
                    className={`p-3 rounded-lg border cursor-pointer transition text-xs ${
                      isSelected
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-950 shadow-xs'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold">
                      <span>{slot.date}</span>
                      {isSelected && <span className="text-[10px] bg-emerald-700 text-white px-1.5 py-0.5 rounded">Seleccionado</span>}
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1">{slot.analyst}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{slot.room}</p>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-4 mt-3 border-t border-slate-100 flex-wrap gap-2">
              <div className="text-xs text-slate-600">
                {equifax.meetingScheduledDate ? (
                  <span className="font-semibold text-emerald-800 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Reunión agendada para: {equifax.meetingScheduledDate}
                  </span>
                ) : (
                  <span>Seleccione un horario para coordinar la cita con el cliente.</span>
                )}
              </div>

              {!equifax.meetingScheduledDate && (
                <button
                  onClick={() => scheduleCreditMeeting(activeCase.id, selectedSlot)}
                  className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold rounded-lg shadow-xs transition"
                >
                  Confirmar y Agendar Reunión
                </button>
              )}
            </div>
          </div>

          {/* Carta Compromiso Signing Section */}
          {equifax.meetingScheduledDate && (
            <div className="bg-white rounded-lg border border-amber-200 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h5 className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-emerald-800" />
                  Carta Compromiso con Acuerdos Crediticios
                </h5>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                  equifax.cartaCompromisoSigned ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {equifax.cartaCompromisoSigned ? 'FIRMADA Y VALIDADA' : 'PENDIENTE DE FIRMA'}
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded border border-slate-200 text-xs text-slate-700 leading-relaxed">
                <p>
                  <strong>Acuerdo:</strong> El cliente {customer.fullName} se compromete a mantener saneado su nivel de endeudamiento 
                  y reducir saldos rotativos en tarjetas de crédito antes de la validación del crédito hipotecario definitivo a los 6 meses 
                  previos a la entrega de la propiedad.
                </p>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                {!equifax.cartaCompromisoSigned ? (
                  <button
                    onClick={() => signCartaCompromiso(activeCase.id)}
                    className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 shadow-xs transition"
                  >
                    <PenTool className="w-3.5 h-3.5" /> Registrar Carta Compromiso Firmada
                  </button>
                ) : (
                  <span className="text-xs font-bold text-emerald-800 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Proceso paralelo culminado con éxito.
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
