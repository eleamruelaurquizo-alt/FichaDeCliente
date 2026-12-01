import React from 'react';
import { useApp } from '../../context/AppContext';
import { DocumentItem } from '../../types';
import { 
  Building2, 
  CheckCircle2, 
  Clock, 
  Upload, 
  PenTool, 
  FileText, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Sparkles, 
  Palette,
  CreditCard
} from 'lucide-react';

interface PortalClienteTabProps {
  onOpenDigitalForm: (formType: NonNullable<DocumentItem['digitalFormType']>) => void;
  setActiveTab: (tab: string) => void;
}

export const PortalClienteTab: React.FC<PortalClienteTabProps> = ({ onOpenDigitalForm, setActiveTab }) => {
  const { activeCase, updateDocumentStatus } = useApp();
  const { customer, quotation, documents, acabados } = activeCase;

  const relevantDocs = documents.filter(d => 
    d.requiredFor.includes(customer.employmentType) || d.kit === 1
  );

  const completedCount = relevantDocs.filter(d => d.status === 'CARGADO' || d.status === 'APROBADO').length;
  const progressPercent = Math.round((completedCount / relevantDocs.length) * 100);

  const handleClientUpload = (docId: string) => {
    updateDocumentStatus(activeCase.id, docId, 'CARGADO');
    alert('Documento cargado correctamente. Nuestro equipo lo revisará en breve.');
  };

  return (
    <div className="space-y-6">
      {/* Friendly Hero Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold mb-3 border border-emerald-400/30">
            <Sparkles className="w-3.5 h-3.5 text-emerald-300" /> Portal Oficial del Propietario CostaSol
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-serif tracking-tight text-white">
            ¡Bienvenido/a a su nueva propiedad, {customer.fullName.split(' ')[0]}!
          </h2>
          <p className="text-sm text-emerald-100/90 mt-2 leading-relaxed">
            Estamos muy felices de acompañarle en el camino hacia su nuevo hogar en <strong>Urbanización CostaSol - Etapa {quotation.stage}</strong>. 
            Desde aquí puede revisar su documentación, firmar formularios en línea y dar seguimiento a su promesa de compraventa.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-5 text-xs text-emerald-200">
            <div className="bg-white/10 px-3 py-1.5 rounded-lg border border-white/15">
              Unidad: <strong className="text-white">{quotation.unitCode}</strong> ({quotation.model})
            </div>
            <div className="bg-white/10 px-3 py-1.5 rounded-lg border border-white/15">
              Asesor Asignado: <strong className="text-white">{quotation.advisorName}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Progress & Document Upload Portal */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b pb-4 mb-5">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Documentación Solicitada para su Promesa de Compraventa
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Revise y complete los documentos necesarios. Los formularios oficiales ya tienen sus datos precargados para su comodidad.
            </p>
          </div>

          <div className="text-right">
            <span className="text-xs font-bold text-emerald-900 block">
              {completedCount} de {relevantDocs.length} Documentos Listos ({progressPercent}%)
            </span>
            <div className="w-44 bg-slate-100 rounded-full h-2 mt-1.5 overflow-hidden">
              <div 
                className="bg-emerald-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Clean Document List */}
        <div className="space-y-3">
          {relevantDocs.map((doc) => {
            const isLoaded = doc.status === 'CARGADO' || doc.status === 'APROBADO';

            return (
              <div 
                key={doc.id}
                className="p-4 rounded-xl border border-slate-200 hover:border-emerald-300 bg-slate-50/50 hover:bg-emerald-50/30 transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                    isLoaded ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-500'
                  }`}>
                    {isLoaded ? <CheckCircle2 className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs sm:text-sm text-slate-900">{doc.name}</span>
                      {doc.isDigitalForm && (
                        <span className="text-[10px] bg-purple-100 text-purple-800 px-2 py-0.2 rounded font-bold">
                          Formulario en Línea
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-slate-500 block mt-0.5">
                      {isLoaded ? 'Documento entregado y registrado con éxito.' : 'Pendiente de entrega o firma.'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  {doc.isDigitalForm && doc.digitalFormType && (
                    <button
                      onClick={() => onOpenDigitalForm(doc.digitalFormType!)}
                      className="px-3.5 py-1.5 text-xs font-semibold bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg flex items-center gap-1.5 transition shadow-xs"
                    >
                      <PenTool className="w-3.5 h-3.5" /> Revisar y Firmar Digital
                    </button>
                  )}

                  {!isLoaded && !doc.isDigitalForm && (
                    <button
                      onClick={() => handleClientUpload(doc.id)}
                      className="px-3 py-1.5 text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white rounded-lg flex items-center gap-1.5 transition"
                    >
                      <Upload className="w-3.5 h-3.5" /> Subir Archivo
                    </button>
                  )}

                  {isLoaded && (
                    <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" /> Entregado
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Finishes and Assistance Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Acabados summary for client */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-pink-700 mb-2 font-bold text-xs uppercase tracking-wider">
              <Palette className="w-4 h-4" /> Personalización de su Inmueble
            </div>
            <h4 className="font-bold text-slate-900 text-base">Elección de Acabados de Cocina y Pisos</h4>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Descubra las tonalidades para anaqueles, materiales de mesón (Krion y Granito) y porcelanatos disponibles para su propiedad.
            </p>
            <div className="mt-3 p-3 bg-pink-50/70 border border-pink-200 rounded-lg text-xs">
              <span className="text-slate-600">Paquete actual:</span> <strong>{acabados.selectedPackage}</strong> • 
              <span className="text-slate-600 ml-2">Anaqueles:</span> <strong>{acabados.cabinetColor}</strong>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('acabados')}
            className="mt-4 w-full py-2.5 bg-pink-800 hover:bg-pink-900 text-white rounded-lg text-xs font-bold transition shadow-xs text-center"
          >
            Personalizar Mis Acabados
          </button>
        </div>

        {/* Customer Assistance */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-emerald-700 mb-2 font-bold text-xs uppercase tracking-wider">
              <Phone className="w-4 h-4" /> Asistencia Inmobiliaria Personalizada
            </div>
            <h4 className="font-bold text-slate-900 text-base">¿Tiene dudas o necesita ayuda para cargar sus papeles?</h4>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Su asesor comercial <strong>{quotation.advisorName}</strong> y nuestro equipo de atención están a su completa disposición.
            </p>
            <div className="mt-3 space-y-1.5 text-xs text-slate-700">
              <p>📍 Oficinas: Vía a la Costa Km 19, Guayaquil, Ecuador</p>
              <p>📞 Teléfono PBX: (04) 283-9000 • Celular: 099-876-5432</p>
              <p>✉️ Correo: atencion@costasol.ec</p>
            </div>
          </div>

          <a
            href="mailto:atencion@costasol.ec"
            className="mt-4 w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition shadow-xs text-center block"
          >
            Contactar a Mi Asesor
          </a>
        </div>
      </div>
    </div>
  );
};
