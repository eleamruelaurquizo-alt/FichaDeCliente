import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { STAGE_BANK_ACCOUNTS } from '../../data/mockData';
import { 
  CreditCard, 
  CheckCircle2, 
  Building2, 
  Download, 
  PenTool, 
  FileText, 
  ShieldCheck, 
  PlusCircle 
} from 'lucide-react';

interface DebitoAutomaticoTabProps {
  onOpenDigitalForm: (formType: any) => void;
}

export const DebitoAutomaticoTab: React.FC<DebitoAutomaticoTabProps> = ({ onOpenDigitalForm }) => {
  const { activeCase, currentRole, activateDebitoAutomatico } = useApp();
  const { quotation, customer, debito } = activeCase;
  const stageBank = STAGE_BANK_ACCOUNTS[quotation.stage] || STAGE_BANK_ACCOUNTS.Catania;

  const [clientBank, setClientBank] = useState(debito.bankName || 'Banco Pichincha');
  const [accountType, setAccountType] = useState<'Ahorros' | 'Corriente'>(debito.accountType || 'Corriente');
  const [accountNumber, setAccountNumber] = useState(debito.accountNumber || '2100458921');

  const handleActivate = (e: React.FormEvent) => {
    e.preventDefault();
    activateDebitoAutomatico(activeCase.id, clientBank, accountType, accountNumber);
    alert('Autorización de Débito Automático activada y vinculada a la cuenta recaudadora del Fideicomiso.');
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-700 to-teal-900 text-white flex items-center justify-center shadow-md">
              <CreditCard className="w-6 h-6 text-emerald-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900">
                  Autorización de Débito Automático Bancario
                </h3>
                <span className="text-[11px] bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full">
                  Etapa {quotation.stage}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Disponible en cualquier momento para automatizar el cobro mensual de cuotas de entrada del bien adquirido.
              </p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Estado del Débito</span>
            <span className={`text-xs font-bold px-3 py-1 rounded-full inline-block mt-0.5 ${
              debito.status === 'FIRMADO_ACTIVO' 
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' 
                : 'bg-slate-100 text-slate-700 border border-slate-300'
            }`}>
              {debito.status === 'FIRMADO_ACTIVO' ? 'ACTIVO & VINCULADO' : debito.status}
            </span>
          </div>
        </div>

        {/* Recaudador Account Info for the Active Stage */}
        <div className="mt-5 bg-slate-50 border border-slate-200 rounded-xl p-4">
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
            Cuenta Corriente Recaudadora Oficial del Fideicomiso para esta Etapa:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <span className="text-slate-400 block text-[10px]">Entidad Bancaria:</span>
              <strong className="text-slate-800">{stageBank.bank}</strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">Nombre Fideicomiso:</span>
              <strong className="text-emerald-900">{stageBank.fideicomisoName}</strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">Número de Cuenta:</span>
              <strong className="text-slate-900 font-mono text-sm">{stageBank.accountNumber}</strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">RUC Fiduciario:</span>
              <strong className="text-slate-700 font-mono">{stageBank.ruc}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Form configuration & preview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Setup card */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <Building2 className="w-4 h-4 text-emerald-800" />
            Configurar Datos Bancarios del Cliente ({customer.fullName})
          </h4>

          <form onSubmit={handleActivate} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Banco del Cliente:</label>
              <select
                value={clientBank}
                onChange={(e) => setClientBank(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-emerald-600"
              >
                <option value="Banco Pichincha">Banco Pichincha</option>
                <option value="Banco Guayaquil">Banco Guayaquil</option>
                <option value="Banco del Pacífico">Banco del Pacífico</option>
                <option value="Banco Bolivariano">Banco Bolivariano</option>
                <option value="Banco Internacional">Banco Internacional</option>
                <option value="Produbanco">Produbanco</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Tipo de Cuenta:</label>
                <select
                  value={accountType}
                  onChange={(e) => setAccountType(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-emerald-600"
                >
                  <option value="Corriente">Corriente</option>
                  <option value="Ahorros">Ahorros</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Número de Cuenta:</label>
                <input
                  type="text"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  placeholder="Número de cuenta"
                  required
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-mono text-slate-800 focus:outline-emerald-600"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-bold shadow-xs transition flex items-center justify-center gap-1.5"
              >
                <ShieldCheck className="w-4 h-4" /> Guardar y Activar Débito Automático
              </button>
            </div>
          </form>
        </div>

        {/* Digital Document Preview Card */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-bold text-slate-900 text-sm">Formulario Digital Estandarizado</h4>
              <span className="text-[10px] bg-slate-100 text-slate-600 font-mono px-2 py-0.5 rounded">
                Formato Oficial
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              El formulario estandarizado de autorización de débito precarga los datos personales del titular ({customer.fullName}, C.C. {customer.identification}), 
              el número de cuenta debitada y la acreditación directa en la cuenta del Fideicomiso {quotation.stage} en Banco Internacional.
            </p>

            <div className="mt-4 p-3 rounded-lg bg-emerald-50/60 border border-emerald-200 text-xs text-emerald-900 space-y-1">
              <span className="font-semibold block">Cláusulas de Exoneración y Mandato:</span>
              <p className="text-[11px] text-emerald-800">
                • El cliente exime a la entidad bancaria de cualquier responsabilidad por los débitos reportados por el Fideicomiso.
              </p>
              <p className="text-[11px] text-emerald-800">
                • Se obliga a notificar oportunamente a Constructora Thalía Victoria S.A. en caso de cambio de cuenta.
              </p>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <button
              onClick={() => onOpenDigitalForm('DEBITO_AUTOMATICO')}
              className="flex-1 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition"
            >
              <PenTool className="w-3.5 h-3.5" /> Ver Formulario Digital & Firmar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
