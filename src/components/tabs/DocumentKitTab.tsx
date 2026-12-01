import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DocumentItem, EmploymentType, FundOriginType } from '../../types';
import { 
  FileText, 
  Upload, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Eye, 
  PenTool, 
  Download, 
  ShieldCheck, 
  FileCheck, 
  Filter,
  DollarSign,
  Briefcase,
  Building,
  HelpCircle
} from 'lucide-react';

interface DocumentKitTabProps {
  onOpenDigitalForm: (formType: NonNullable<DocumentItem['digitalFormType']>) => void;
}

export const DocumentKitTab: React.FC<DocumentKitTabProps> = ({ onOpenDigitalForm }) => {
  const { activeCase, currentRole, updateDocumentStatus, uploadCustomDocument } = useApp();
  const { customer, quotation, documents } = activeCase;

  const [activeFilter, setActiveFilter] = useState<'ALL' | 'KIT_1' | 'KIT_2' | 'DIGITAL'>('ALL');
  const [selectedFundOrigin, setSelectedFundOrigin] = useState<FundOriginType>(customer.fundOrigin);

  const kit1Docs = documents.filter(d => d.kit === 1);
  const kit2Docs = documents.filter(d => d.kit === 2 && (d.requiredFor.includes(customer.employmentType) || d.kit === 2));

  const filteredDocs = documents.filter(doc => {
    // Check if relevant for employment type
    const matchesEmp = doc.requiredFor.includes(customer.employmentType) || doc.kit === 1;
    if (!matchesEmp) return false;

    if (activeFilter === 'KIT_1') return doc.kit === 1;
    if (activeFilter === 'KIT_2') return doc.kit === 2;
    if (activeFilter === 'DIGITAL') return doc.isDigitalForm;
    return true;
  });

  const kit1CompletedCount = kit1Docs.filter(d => d.status === 'CARGADO' || d.status === 'APROBADO').length;
  const kit2RelevantDocs = documents.filter(d => d.kit === 2 && d.requiredFor.includes(customer.employmentType));
  const kit2CompletedCount = kit2RelevantDocs.filter(d => d.status === 'CARGADO' || d.status === 'APROBADO').length;

  const handleSimulateUpload = (docId: string) => {
    updateDocumentStatus(activeCase.id, docId, 'CARGADO');
  };

  const handleApproveDoc = (docId: string) => {
    updateDocumentStatus(activeCase.id, docId, 'APROBADO');
  };

  return (
    <div className="space-y-6">
      {/* SLA & Header Notice Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b pb-4 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900">
                Gestión y Recolección Documental (Full Kit 1 y 2)
              </h3>
              <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full border border-emerald-300">
                Perfil: {customer.employmentType} ({customer.buyerType})
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Los formularios en blanco son digitalizados con información precargada de la cotización para evitar trabajo repetitivo.
            </p>
          </div>

          {/* Internal SLA metric (hidden to client in wording, controlled internally) */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-right">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
              Control Interno de Tiempo SLA
            </span>
            <div className="flex items-center gap-2 mt-0.5">
              <Clock className="w-4 h-4 text-emerald-700" />
              <span className="text-xs font-bold text-slate-800">
                Ventana Operativa: <span className="text-emerald-700">Día 3 de 8 días</span>
              </span>
            </div>
            <p className="text-[10px] text-slate-500 mt-0.5">
              Recolección entre 24h y 8 días tras confirmación de reserva.
            </p>
          </div>
        </div>

        {/* Progress Counters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-emerald-50/60 border border-emerald-200 rounded-lg p-3.5 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold text-emerald-900 uppercase block">FULL KIT 1 (Inmediato)</span>
              <p className="text-xs text-emerald-700">Cédula, Proforma, Comprobante $2k-$3k, Recibo y Carta de Intención</p>
            </div>
            <div className="text-right">
              <span className="text-xl font-extrabold text-emerald-900">{kit1CompletedCount} / {kit1Docs.length}</span>
              <span className="text-[10px] text-emerald-700 block font-medium">
                {kit1CompletedCount === kit1Docs.length ? '✅ Completo' : 'En proceso'}
              </span>
            </div>
          </div>

          <div className="bg-blue-50/60 border border-blue-200 rounded-lg p-3.5 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold text-blue-900 uppercase block">FULL KIT 2 (24h a 8 días)</span>
              <p className="text-xs text-blue-700">Residencia fiscal, Info Básica, Licitud de Fondos, Soportes laborales</p>
            </div>
            <div className="text-right">
              <span className="text-xl font-extrabold text-blue-900">{kit2CompletedCount} / {kit2RelevantDocs.length}</span>
              <span className="text-[10px] text-blue-700 block font-medium">
                {kit2CompletedCount === kit2RelevantDocs.length ? '✅ Completo' : 'Recopilando'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Justification of Funds section for transactions >= $10,000 */}
      <div className="bg-amber-50/50 border border-amber-200 rounded-xl p-5 shadow-xs">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-600 text-white flex items-center justify-center shrink-0">
            <DollarSign className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h4 className="font-bold text-amber-950 text-sm">
                Justificación de Procedencia de Fondos (Operaciones ≥ $10,000.00 UAFE)
              </h4>
              <span className="text-[11px] bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-semibold border border-amber-300">
                Valor Propiedad: ${quotation.finalSalePrice.toLocaleString()}
              </span>
            </div>
            <p className="text-xs text-amber-900/80 mt-1">
              Como soporte al formulario de licitud de fondos, el cliente debe acreditar el origen legal según la normativa ecuatoriana:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-3 text-xs">
              <div className="p-2.5 bg-white rounded border border-amber-200">
                <span className="font-semibold text-slate-800 block">Tipo Declarado:</span>
                <span className="text-emerald-800 font-bold">{customer.fundOrigin}</span>
              </div>
              <div className="p-2.5 bg-white rounded border border-amber-200 sm:col-span-2">
                <span className="font-semibold text-slate-800 block">Documento de Soporte Obligatorio:</span>
                <span className="text-slate-600">
                  {customer.fundOrigin === 'Venta de Inmueble' && 'Escritura de compraventa debidamente inscrita en Registro de la Propiedad.'}
                  {customer.fundOrigin === 'Venta de Vehículo' && 'Carta de venta del vehículo notarizada.'}
                  {customer.fundOrigin === 'Donación' && 'Escritura de donación y/o declaración de impuesto a la herencia en el SRI.'}
                  {customer.fundOrigin === 'Herencia' && 'Posesión efectiva de bienes o testamento legalmente protocolizado.'}
                  {customer.fundOrigin === 'Préstamo Personal' && 'Contrato de mutuo bancario debidamente suscrito.'}
                  {customer.fundOrigin === 'Rendimientos / Negocio' && 'Declaraciones de Renta SRI 3 años + IVA 6 meses + Estados de cuenta.'}
                  {customer.fundOrigin === 'Ahorros / Sueldo' && 'Roles de pago certificados por RRHH y movimientos bancarios.'}
                  {customer.fundOrigin === 'Extraordinario (Oficial Cumplimiento)' && 'Dictamen emitido por el Oficial de Cumplimiento de CostaSol.'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-lg border border-slate-200">
          <button
            onClick={() => setActiveFilter('ALL')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${activeFilter === 'ALL' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Todos ({filteredDocs.length})
          </button>
          <button
            onClick={() => setActiveFilter('KIT_1')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${activeFilter === 'KIT_1' ? 'bg-emerald-800 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Full Kit 1 (Inmediatos)
          </button>
          <button
            onClick={() => setActiveFilter('KIT_2')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${activeFilter === 'KIT_2' ? 'bg-blue-800 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Full Kit 2 (SLA 8 Días)
          </button>
          <button
            onClick={() => setActiveFilter('DIGITAL')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${activeFilter === 'DIGITAL' ? 'bg-purple-800 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Formularios Digitales Precargados
          </button>
        </div>

        <div className="text-xs text-slate-500">
          {currentRole === 'comercial' && 'Asesor Comercial puede cargar en nombre del cliente si es necesario.'}
          {currentRole === 'cliente' && 'Puede visualizar los formularios prellenados y firmarlos con 1 clic.'}
        </div>
      </div>

      {/* Documents Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="divide-y divide-slate-100">
          {filteredDocs.map((doc) => {
            const isLoaded = doc.status === 'CARGADO' || doc.status === 'APROBADO';
            const isApproved = doc.status === 'APROBADO';

            return (
              <div key={doc.id} className="p-4 hover:bg-slate-50/70 transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                    isApproved 
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' 
                      : isLoaded 
                      ? 'bg-blue-100 text-blue-800 border border-blue-300' 
                      : 'bg-slate-100 text-slate-400 border border-slate-200'
                  }`}>
                    {isApproved ? <CheckCircle2 className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                  </div>

                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-slate-900 text-xs sm:text-sm">{doc.name}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                        doc.kit === 1 ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-blue-50 text-blue-800 border border-blue-200'
                      }`}>
                        Kit {doc.kit}
                      </span>
                      {doc.isDigitalForm && (
                        <span className="text-[10px] bg-purple-50 text-purple-800 px-2 py-0.5 rounded font-bold border border-purple-200">
                          Digital Autollenado
                        </span>
                      )}
                      {doc.signedElectronically && (
                        <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-medium flex items-center gap-1 border border-emerald-200">
                          <ShieldCheck className="w-3 h-3" /> Firmado Digital
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-1">
                      <span>Categoría: <strong className="text-slate-600 capitalize">{doc.category}</strong></span>
                      {doc.uploadedAt && <span>Fecha: <strong className="text-slate-600">{doc.uploadedAt}</strong></span>}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  {doc.isDigitalForm && doc.digitalFormType && (
                    <button
                      onClick={() => onOpenDigitalForm(doc.digitalFormType!)}
                      className="px-3 py-1.5 text-xs font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300 rounded-lg flex items-center gap-1.5 transition"
                    >
                      <PenTool className="w-3.5 h-3.5 text-emerald-700" /> Ver & Firmar Digital
                    </button>
                  )}

                  {!isLoaded ? (
                    <button
                      onClick={() => handleSimulateUpload(doc.id)}
                      className="px-3 py-1.5 text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white rounded-lg flex items-center gap-1.5 shadow-xs transition"
                    >
                      <Upload className="w-3.5 h-3.5" /> Cargar Archivo
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> {doc.status}
                      </span>
                      {currentRole !== 'cliente' && !isApproved && (
                        <button
                          onClick={() => handleApproveDoc(doc.id)}
                          className="px-2.5 py-1 text-[11px] font-semibold bg-emerald-700 text-white rounded hover:bg-emerald-800 transition"
                        >
                          Aprobar
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
