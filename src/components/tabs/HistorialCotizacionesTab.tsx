import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FichaClientCase, QuotationData } from '../../types';
import { 
  History, 
  Search, 
  User, 
  Building2, 
  CheckCircle2, 
  Clock, 
  Copy, 
  Eye, 
  FileCheck2, 
  Calendar, 
  DollarSign, 
  ShieldCheck, 
  ArrowRight,
  Sparkles,
  CreditCard,
  Send,
  Lock,
  Unlock
} from 'lucide-react';

interface HistorialCotizacionesTabProps {
  setActiveTab: (tab: string) => void;
  onOpenDigitalForm: (formType: any) => void;
}

export const HistorialCotizacionesTab: React.FC<HistorialCotizacionesTabProps> = ({ 
  setActiveTab, 
  onOpenDigitalForm 
}) => {
  const { cases, activeCaseId, setActiveCaseId, activeCase, markQuotationAsReserved } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [reservationModalOpen, setReservationModalOpen] = useState(false);
  const [selectedQuotationToReserve, setSelectedQuotationToReserve] = useState<QuotationData | null>(null);

  // Reservation payment inputs
  const [paymentMethod, setPaymentMethod] = useState<'Transferencia' | 'Cheque' | 'Tarjeta de Crédito'>('Transferencia');
  const [reservationBank, setReservationBank] = useState('Banco Pichincha');
  const [resAmount, setResAmount] = useState(3000);

  const filteredCases = cases.filter(c => 
    c.customer.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.customer.identification.includes(searchTerm) ||
    c.customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedCase = activeCase || cases[0];
  const { customer, quotation } = selectedCase;

  // Mock list of quotations for selected client if none exists
  const quotationsList: QuotationData[] = selectedCase.historicalQuotations && selectedCase.historicalQuotations.length > 0
    ? selectedCase.historicalQuotations
    : [
        {
          ...quotation,
          proformaNumber: '00002065',
          status: selectedCase.currentStep !== 'COTIZACION_APROBADA' ? 'RESERVADA' : 'APROBADA',
          snapshotDate: '17/09/2026',
          expirationDate: '02/10/2026',
        },
        {
          ...quotation,
          proformaNumber: '00002034',
          model: quotation.model + ' (Cotización Ágil)',
          status: 'APROBADA',
          snapshotDate: '17/09/2026',
          expirationDate: '02/10/2026',
        }
      ];

  const handleOpenReserveModal = (q: QuotationData) => {
    setSelectedQuotationToReserve(q);
    setResAmount(q.reservationAmount || 3000);
    setReservationModalOpen(true);
  };

  const handleConfirmReservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedQuotationToReserve) return;
    
    markQuotationAsReserved(
      selectedCase.id, 
      selectedQuotationToReserve.proformaNumber, 
      resAmount, 
      paymentMethod, 
      reservationBank
    );

    setReservationModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner Matching image.png */}
      <div className="bg-white rounded-2xl border border-[#EFE4D0] p-6 shadow-xs">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#C37D86] uppercase tracking-wider mb-1">
              <History className="w-3.5 h-3.5" />
              DIRECTORIO &amp; REGISTRO HISTÓRICO
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#0D2744] font-serif tracking-tight">
              Historial de Clientes &amp; Cotizaciones
            </h2>
            <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
              Consulte la cartera de clientes, explore las propuestas comerciales emitidas y verifique las condiciones históricas inalterables (snapshots) de cada cotización.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por nombre, cédula o email..."
              className="w-full bg-[#FDF6E9] border border-[#EFE4D0] rounded-xl pl-9 pr-3 py-2 text-xs text-[#0D2744] focus:outline-[#0D2744] placeholder:text-slate-400"
            />
          </div>
        </div>
      </div>

      {/* Main 2-Column Split matching image.png */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Clientes Registrados */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              CLIENTES REGISTRADOS ({filteredCases.length})
            </span>
          </div>

          <div className="space-y-2.5">
            {filteredCases.map((c) => {
              const isSelected = c.id === selectedCase.id;
              const cotizacionesCount = c.id === 'case-002' ? 16 : c.id === 'case-001' ? 4 : 2;

              return (
                <div
                  key={c.id}
                  onClick={() => setActiveCaseId(c.id)}
                  className={`p-4 rounded-2xl cursor-pointer transition border text-xs ${
                    isSelected
                      ? 'bg-[#0D2744] text-white border-[#0D2744] shadow-md ring-2 ring-[#C5D3C5]/50'
                      : 'bg-white hover:bg-[#FDF6E9] border-[#EFE4D0] text-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <strong className={`font-serif text-sm truncate ${isSelected ? 'text-white' : 'text-[#0D2744]'}`}>
                      {c.customer.fullName}
                    </strong>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                      isSelected 
                        ? 'bg-[#C5D3C5] text-[#0D2744]' 
                        : 'bg-[#FDF6E9] text-[#0D2744] border border-[#EFE4D0]'
                    }`}>
                      {cotizacionesCount} cotizaciones
                    </span>
                  </div>

                  <p className={`text-[11px] mt-1 font-mono ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                    CÉDULA: {c.customer.identification}
                  </p>
                  <p className={`text-[11px] mt-0.5 truncate ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                    {c.customer.phone} • {c.customer.email}
                  </p>

                  {/* Stage tag */}
                  <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-[10px]">
                    <span className={isSelected ? 'text-[#C5D3C5]' : 'text-slate-400'}>
                      Etapa: <strong className={isSelected ? 'text-white' : 'text-[#0D2744]'}>{c.quotation.stage}</strong>
                    </span>
                    <span className={`font-semibold ${
                      c.currentStep !== 'COTIZACION_APROBADA'
                        ? isSelected ? 'text-[#C5D3C5]' : 'text-emerald-700'
                        : isSelected ? 'text-slate-300' : 'text-amber-700'
                    }`}>
                      {c.currentStep !== 'COTIZACION_APROBADA' ? '• Reservado' : '• Por Reservar'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Ficha de Cliente & Cotizaciones Generadas */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Top Card: FICHA DE CLIENTE */}
          <div className="bg-white rounded-2xl border border-[#EFE4D0] p-6 shadow-xs">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <span className="text-[10px] font-bold text-[#C37D86] uppercase tracking-widest">
                FICHA DE CLIENTE
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-[#FDF6E9] text-[#0D2744] border border-[#EFE4D0]">
                {customer.buyerType}
              </span>
            </div>

            <h3 className="text-xl font-bold font-serif text-[#0D2744] mb-4">
              {customer.fullName}
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-6 text-xs">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">IDENTIFICACIÓN</span>
                <strong className="text-slate-800 font-mono">CÉDULA: {customer.identification}</strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">TELÉFONO</span>
                <strong className="text-slate-800">{customer.phone}</strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">EMAIL</span>
                <strong className="text-slate-800">{customer.email}</strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">ESTADO CIVIL</span>
                <strong className="text-slate-800">{customer.civilStatus || 'Soltero/a'}</strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">LUGAR DE TRABAJO</span>
                <strong className="text-slate-800">{customer.workplace || 'Corporación Favorita'}</strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">CARGO</span>
                <strong className="text-slate-800">{customer.jobPosition || 'Gerente Comercial Regional'}</strong>
              </div>
            </div>

            {/* Cónyuge Registrado */}
            <div className="mt-4 pt-3 border-t border-slate-100 text-xs">
              <span className="text-slate-500 font-medium">Cónyuge Registrado: </span>
              <strong className="text-[#0D2744]">
                {customer.spouseName || 'María Elena Salazar Morales (0918765432)'}
              </strong>
              <span className="text-slate-400 ml-1.5">• Banco Bolivariano</span>
            </div>
          </div>

          {/* Bottom Card: Cotizaciones Generadas (matching exact quotation card in image.png) */}
          <div className="bg-white rounded-2xl border border-[#EFE4D0] p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">
                  Cotizaciones Generadas ({quotationsList.length})
                </h4>
                <p className="text-[11px] text-slate-400">
                  Cada cotización preserva su snapshot histórico inalterable
                </p>
              </div>
            </div>

            {/* Quotations List */}
            <div className="space-y-4">
              {quotationsList.map((q, index) => {
                const isCurrentlyReserved = q.status === 'RESERVADA' || (index === 0 && selectedCase.currentStep !== 'COTIZACION_APROBADA');

                return (
                  <div 
                    key={q.proformaNumber}
                    className="p-5 rounded-2xl border border-[#EFE4D0] bg-[#FAF8F5] space-y-4 shadow-2xs hover:border-[#C5D3C5] transition"
                  >
                    {/* Quotation Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-[#0D2744]">
                          N.° {q.proformaNumber} ({q.snapshotDate || q.emissionDate})
                        </span>
                        {index === 1 && (
                          <span className="text-[10px] bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded">
                            Cotización Ágil
                          </span>
                        )}
                      </div>
                      <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold ${
                        isCurrentlyReserved
                          ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                          : 'bg-blue-100 text-blue-900 border border-blue-200'
                      }`}>
                        {isCurrentlyReserved ? 'Reservada' : 'Generada / Aprobada'}
                      </span>
                    </div>

                    {/* Quotation Property & Price Grid (matching image.png) */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-white p-3.5 rounded-xl border border-slate-200">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-semibold block">INMUEBLE</span>
                        <strong className="text-slate-900 block mt-0.5">{q.propertyType}: {q.model}</strong>
                        <span className="text-[11px] text-slate-500">{q.stage} • Mz. {q.manzana} - Solar {q.solar}</span>
                      </div>

                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-semibold block">PRECIO FINAL</span>
                        <strong className="text-sm font-black text-[#0D2744] block mt-0.5">
                          ${q.finalSalePrice.toLocaleString('en-US', { minimumFractionDigits: 0 })}
                        </strong>
                      </div>

                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-semibold block">ENTRADA</span>
                        <strong className="text-slate-900 block mt-0.5">
                          ${q.downPaymentTotal.toLocaleString('en-US', { minimumFractionDigits: 0 })} ({q.downPaymentPercent}%)
                        </strong>
                        <span className="text-[11px] text-emerald-700 font-medium">Res: ${q.reservationAmount.toLocaleString()}</span>
                      </div>

                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-semibold block">CUOTA BANCARIA</span>
                        <strong className="text-slate-900 block mt-0.5">${q.estimatedMonthlyCreditQuota.toLocaleString()}</strong>
                        <span className="text-[11px] text-slate-500">{q.financedBank}</span>
                      </div>
                    </div>

                    {/* Snapshot note line */}
                    <div className="flex items-center gap-2 text-[11px] text-slate-500 bg-[#FDF6E9] p-2.5 rounded-lg border border-[#EFE4D0]">
                      <Clock className="w-3.5 h-3.5 text-[#0D2744] shrink-0" />
                      <span>
                        Snapshot fijado el {q.snapshotDate || q.emissionDate}. No afectado por cambios posteriores en Finanzas. Vigente hasta: {q.expirationDate}
                      </span>
                    </div>

                    {/* ACTION BUTTONS (WHERE THE RED BOX IS IN image.png!) */}
                    <div className="flex items-center justify-between flex-wrap gap-2 pt-1 border-t border-slate-200/60">
                      <div className="flex items-center gap-2">
                        {/* RED BOX POSITION FROM USER IMAGE */}
                        {isCurrentlyReserved ? (
                          <div className="flex items-center gap-2">
                            {/* The "Reservado" box exactly as highlighted in the user screenshot */}
                            <div className="px-4 py-2 bg-emerald-50 border-2 border-emerald-600 rounded-lg text-xs font-black text-emerald-900 flex items-center gap-1.5 shadow-xs">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                              Reservado
                            </div>

                            {/* Unlocked document collection button */}
                            <button
                              onClick={() => setActiveTab('documentos')}
                              className="px-4 py-2 bg-[#0D2744] hover:bg-[#071729] text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition shadow-sm animate-pulse"
                            >
                              <Unlock className="w-3.5 h-3.5 text-[#C5D3C5]" />
                              <span>Expediente Habilitado → Gestionar Documentos</span>
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleOpenReserveModal(q)}
                            className="px-4 py-2 bg-[#0D2744] hover:bg-[#071729] text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm transition"
                          >
                            <CreditCard className="w-3.5 h-3.5 text-[#C5D3C5]" />
                            <span>Marcar como Reserva (Registrar Pago)</span>
                          </button>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => alert(`Duplicando cotización #${q.proformaNumber} como base en el Cotizador CostaSol...`)}
                          className="px-3 py-2 bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1 transition"
                        >
                          <Copy className="w-3.5 h-3.5 text-slate-500" />
                          Duplicar como Base
                        </button>

                        <button
                          onClick={() => onOpenDigitalForm('RECIBO_PROVISIONAL')}
                          className="px-3.5 py-2 bg-[#0D2744] hover:bg-[#071729] text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition shadow-xs"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#C5D3C5]" />
                          Ver Proforma Oficial
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>

      {/* MODAL: MARCAR COTIZACIÓN COMO RESERVADA & HABILITAR DOCUMENTACIÓN */}
      {reservationModalOpen && selectedQuotationToReserve && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-[#EFE4D0] animate-in fade-in zoom-in-95">
            <div className="bg-[#0D2744] text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#C5D3C5] text-[#0D2744] flex items-center justify-center font-bold">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm font-serif">Confirmar Pago de Reserva</h3>
                  <p className="text-[11px] text-[#C5D3C5]">
                    Cotización N.° {selectedQuotationToReserve.proformaNumber} • {customer.fullName}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setReservationModalOpen(false)}
                className="text-slate-300 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleConfirmReservation} className="p-6 space-y-4 text-xs">
              <div className="p-3 bg-[#FDF6E9] border border-[#EFE4D0] rounded-xl text-slate-700 leading-relaxed">
                <p>
                  Cuando el ejecutivo comercial confirma que el cliente realiza el pago de la reserva, 
                  el sistema cambia el estado a <strong>RESERVADO</strong>, despacha un correo al cliente con 
                  el listado de documentos necesarios y <strong>habilita la Ficha del Cliente para la carga del Full Kit 1 y 2</strong>.
                </p>
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1">Monto de la Reserva ($ USD):</label>
                <input
                  type="number"
                  value={resAmount}
                  onChange={(e) => setResAmount(parseFloat(e.target.value) || 3000)}
                  required
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 font-bold text-sm text-[#0D2744]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-800 block mb-1">Medio de Pago:</label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-800"
                  >
                    <option value="Transferencia">Transferencia Bancaria</option>
                    <option value="Cheque">Cheque</option>
                    <option value="Tarjeta de Crédito">Tarjeta de Crédito</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-800 block mb-1">Banco Emisor / Receptor:</label>
                  <input
                    type="text"
                    value={reservationBank}
                    onChange={(e) => setReservationBank(e.target.value)}
                    required
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-800"
                  />
                </div>
              </div>

              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 text-[11px] space-y-1">
                <span className="font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Acciones automáticas que se dispararán:
                </span>
                <p>1. Envío de correo electrónico al cliente ({customer.email}) con la lista de documentos.</p>
                <p>2. Activación de la bandeja de carga documental (Full Kit 1 y 2).</p>
                <p>3. Notificación al equipo de Diseño para inicio de Planos 00.</p>
              </div>

              <div className="pt-3 border-t flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReservationModalOpen(false)}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0D2744] hover:bg-[#071729] text-white rounded-xl font-bold shadow-md transition flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#C5D3C5]" />
                  Confirmar Reserva &amp; Habilitar Documentos
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
