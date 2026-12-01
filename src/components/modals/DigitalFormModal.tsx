import React, { useState, useRef, useEffect } from 'react';
import { FichaClientCase, DocumentItem, CustomerData, FundOriginType } from '../../types';
import { STAGE_BANK_ACCOUNTS } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { 
  X, 
  Printer, 
  Download, 
  CheckCircle2, 
  FileText, 
  PenTool, 
  RotateCcw,
  ShieldCheck,
  Building2,
  Calendar,
  AlertTriangle,
  Save,
  Check,
  Edit3
} from 'lucide-react';

interface DigitalFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  formType: NonNullable<DocumentItem['digitalFormType']>;
  caseData: FichaClientCase;
  onSignComplete?: () => void;
}

export const DigitalFormModal: React.FC<DigitalFormModalProps> = ({
  isOpen,
  onClose,
  formType,
  caseData,
  onSignComplete,
}) => {
  const { updateCustomerData, activateDebitoAutomatico } = useApp();
  const { customer, quotation, works, acabados, desistimiento } = caseData;
  const stageBank = STAGE_BANK_ACCOUNTS[quotation.stage] || STAGE_BANK_ACCOUNTS.Catania;

  // View mode: 'edit_fields' (Llenar campos en el sistema) vs 'preview_pdf' (Generar PDF oficial para firma)
  const [modalMode, setModalMode] = useState<'edit_fields' | 'preview_pdf'>('edit_fields');

  // Interactive Form State (Editable by client or advisor)
  const [formData, setFormData] = useState({
    fullName: customer.fullName || '',
    identification: customer.identification || '',
    phone: customer.phone || '',
    email: customer.email || '',
    birthDate: customer.birthDate || '1961-10-07',
    nationality: customer.nationality || 'Ecuatoriana',
    civilStatus: customer.civilStatus || 'Casado/a',
    address: customer.address || 'Puerto Azul Mz A Villa 7',
    city: customer.city || 'Guayaquil',
    province: customer.province || 'Guayas',
    averageMonthlyIncome: customer.averageMonthlyIncome || 4500,
    employmentType: customer.employmentType || 'Independiente',
    
    // Spouse data
    spouseName: customer.spouseName || '',
    spouseIdentification: customer.spouseIdentification || '',
    spousePhone: customer.spousePhone || '',
    spouseEmail: customer.spouseEmail || '',
    spouseJob: customer.spouseJob || '',

    // Tax Residence (FATCA)
    isUsPersonForTax: customer.isUsPersonForTax || false,
    usTaxId: customer.usTaxId || '',
    taxResidentOtherCountries: customer.taxResidentOtherCountries || false,
    otherTaxCountries: (customer.otherTaxCountries || []).join(', '),

    // Funds Origin
    fundOrigin: customer.fundOrigin || 'Ahorros / Sueldo',
    fundOriginDetails: customer.fundOriginDetails || 'Rendimientos y actividades comerciales legítimas.',
    bankInstitution: 'Banco Pichincha',
    accountType: 'Corriente',
    accountNumber: '2100458921',
  });

  // Signature state
  const [signatureMode, setSignatureMode] = useState<'draw' | 'type'>('type');
  const [signatureText, setSignatureText] = useState(formData.fullName);
  const [isSigned, setIsSigned] = useState(false);
  const [showSignPanel, setShowSignPanel] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    setFormData({
      fullName: customer.fullName || '',
      identification: customer.identification || '',
      phone: customer.phone || '',
      email: customer.email || '',
      birthDate: customer.birthDate || '1961-10-07',
      nationality: customer.nationality || 'Ecuatoriana',
      civilStatus: customer.civilStatus || 'Casado/a',
      address: customer.address || 'Puerto Azul Mz A Villa 7',
      city: customer.city || 'Guayaquil',
      province: customer.province || 'Guayas',
      averageMonthlyIncome: customer.averageMonthlyIncome || 4500,
      employmentType: customer.employmentType || 'Independiente',
      spouseName: customer.spouseName || '',
      spouseIdentification: customer.spouseIdentification || '',
      spousePhone: customer.spousePhone || '',
      spouseEmail: customer.spouseEmail || '',
      spouseJob: customer.spouseJob || '',
      isUsPersonForTax: customer.isUsPersonForTax || false,
      usTaxId: customer.usTaxId || '',
      taxResidentOtherCountries: customer.taxResidentOtherCountries || false,
      otherTaxCountries: (customer.otherTaxCountries || []).join(', '),
      fundOrigin: customer.fundOrigin || 'Ahorros / Sueldo',
      fundOriginDetails: customer.fundOriginDetails || '',
      bankInstitution: caseData.debito.bankName || 'Banco Pichincha',
      accountType: caseData.debito.accountType || 'Corriente',
      accountNumber: caseData.debito.accountNumber || '2100458921',
    });
    setSignatureText(customer.fullName);
  }, [caseData, formType]);

  if (!isOpen) return null;

  const handleSaveFields = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    // Update live client record
    updateCustomerData(caseData.id, {
      fullName: formData.fullName,
      identification: formData.identification,
      phone: formData.phone,
      email: formData.email,
      birthDate: formData.birthDate,
      nationality: formData.nationality,
      civilStatus: formData.civilStatus as any,
      address: formData.address,
      city: formData.city,
      province: formData.province,
      averageMonthlyIncome: Number(formData.averageMonthlyIncome),
      employmentType: formData.employmentType as any,
      spouseName: formData.spouseName,
      spouseIdentification: formData.spouseIdentification,
      spousePhone: formData.spousePhone,
      spouseEmail: formData.spouseEmail,
      spouseJob: formData.spouseJob,
      isUsPersonForTax: formData.isUsPersonForTax,
      usTaxId: formData.usTaxId,
      taxResidentOtherCountries: formData.taxResidentOtherCountries,
      fundOrigin: formData.fundOrigin as FundOriginType,
      fundOriginDetails: formData.fundOriginDetails,
    });

    if (formType === 'DEBITO_AUTOMATICO') {
      activateDebitoAutomatico(caseData.id, formData.bankInstitution, formData.accountType as any, formData.accountNumber);
    }

    // Switch to generated PDF view
    setModalMode('preview_pdf');
  };

  const handlePrint = () => {
    window.print();
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const rect = canvas.getBoundingClientRect();
        ctx.beginPath();
        ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
      }
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const rect = canvas.getBoundingClientRect();
        ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
        ctx.strokeStyle = '#0D2744';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const handleConfirmSignature = () => {
    setIsSigned(true);
    setShowSignPanel(false);
    if (onSignComplete) onSignComplete();
  };

  const getFormTitle = () => {
    switch (formType) {
      case 'RECIBO_PROVISIONAL': return 'Recibo Provisional por Pago de Reserva';
      case 'CARTA_INTENCION': return 'Carta de Intención de Reservación';
      case 'INFORMACION_BASICA': return 'Formulario de Información Básica (Persona Natural/Jurídica)';
      case 'RESIDENCIA_FISCAL': return 'Auto Certificación de Residencia Fiscal (FATCA/CRS)';
      case 'LICITUD_FONDOS': return 'Declaración UAFE y Origen Lícito de Recursos (≥ $10,000)';
      case 'DEBITO_AUTOMATICO': return 'Autorización de Débito Automático Bancario';
      case 'ACTA_ACABADOS': return 'Acta de Elección de Acabados de Inmueble';
      case 'MINUTA_PROMESA': return 'Minuta Notarial de Promesa de Compraventa';
      case 'MINUTA_ADHESION_FIDEICOMISO': return 'Contrato de Adhesión al Fideicomiso Mercantil';
      case 'MINUTA_RESTITUCION': return 'Minuta de Restitución y Terminación del Fideicomiso';
      case 'CARTA_DESISTIMIENTO': return 'Carta Formal de Solicitud de Desistimiento';
      default: return 'Documento Digital Oficial CostaSol';
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden border border-[#EFE4D0] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Top Header */}
        <div className="bg-[#0D2744] text-white px-6 py-3.5 flex items-center justify-between border-b border-[#071729]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#C5D3C5] text-[#0D2744] flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm leading-tight text-white font-serif">
                {getFormTitle()}
              </h3>
              <p className="text-[10px] text-[#C5D3C5] tracking-wide">
                Urbanización CostaSol • Etapa {quotation.stage} • Unidad {quotation.unitCode}
              </p>
            </div>
          </div>

          {/* Mode Switch Tabs */}
          <div className="flex items-center gap-2">
            <div className="bg-white/10 p-1 rounded-xl flex items-center gap-1 border border-white/10">
              <button
                onClick={() => setModalMode('edit_fields')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                  modalMode === 'edit_fields'
                    ? 'bg-[#C5D3C5] text-[#0D2744] shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Edit3 className="w-3.5 h-3.5" /> 1. Llenar en el Sistema
              </button>
              <button
                onClick={() => setModalMode('preview_pdf')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                  modalMode === 'preview_pdf'
                    ? 'bg-[#C5D3C5] text-[#0D2744] shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" /> 2. PDF Oficial & Firma
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition ml-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#F8F6F0]">
          
          {/* MODO 1: EDIT FIELDS IN THE SYSTEM */}
          {modalMode === 'edit_fields' && (
            <div className="bg-white rounded-xl p-6 border border-[#EFE4D0] shadow-xs space-y-6">
              <div className="bg-[#FDF6E9] border border-[#EFE4D0] rounded-xl p-4 flex items-start gap-3">
                <Edit3 className="w-5 h-5 text-[#0D2744] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-xs text-[#0D2744] uppercase tracking-wider">
                    Paso 1: Completar Información que el Sistema Desconoce
                  </h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Complete o actualice los campos requeridos por el fideicomiso y la notaría. Al guardar, 
                    el sistema generará el PDF final listo para firma digital o manual.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSaveFields} className="space-y-5 text-xs">
                {/* Personal Information */}
                <div>
                  <h5 className="font-bold text-[#0D2744] text-xs uppercase tracking-wide border-b border-slate-200 pb-1.5 mb-3">
                    Información del Titular (Comprador)
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">Nombre Completo:</label>
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        required
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">Cédula / Pasaporte / RUC:</label>
                      <input
                        type="text"
                        value={formData.identification}
                        onChange={(e) => setFormData({ ...formData, identification: e.target.value })}
                        required
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">Fecha de Nacimiento:</label>
                      <input
                        type="date"
                        value={formData.birthDate}
                        onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">Teléfono Celular:</label>
                      <input
                        type="text"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">Correo Electrónico:</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">Estado Civil:</label>
                      <select
                        value={formData.civilStatus}
                        onChange={(e) => setFormData({ ...formData, civilStatus: e.target.value as any })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-800"
                      >
                        <option value="Casado/a">Casado/a</option>
                        <option value="Soltero/a">Soltero/a</option>
                        <option value="Unión Libre">Unión Libre</option>
                        <option value="Divorciado/a">Divorciado/a</option>
                        <option value="Viudo/a">Viudo/a</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="font-semibold text-slate-700 block mb-1">Dirección Domiciliaria Exacta:</label>
                      <input
                        type="text"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">Ciudad / Cantón:</label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-800"
                      />
                    </div>
                  </div>
                </div>

                {/* Spouse Details if married */}
                {formData.civilStatus === 'Casado/a' && (
                  <div>
                    <h5 className="font-bold text-[#0D2744] text-xs uppercase tracking-wide border-b border-slate-200 pb-1.5 mb-3">
                      Información del Cónyuge (Para escrituración fiduciaria)
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="font-semibold text-slate-700 block mb-1">Nombre Completo del Cónyuge:</label>
                        <input
                          type="text"
                          value={formData.spouseName}
                          onChange={(e) => setFormData({ ...formData, spouseName: e.target.value })}
                          placeholder="Nombre y Apellidos"
                          className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-800"
                        />
                      </div>
                      <div>
                        <label className="font-semibold text-slate-700 block mb-1">Cédula del Cónyuge:</label>
                        <input
                          type="text"
                          value={formData.spouseIdentification}
                          onChange={(e) => setFormData({ ...formData, spouseIdentification: e.target.value })}
                          placeholder="09..."
                          className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-800"
                        />
                      </div>
                      <div>
                        <label className="font-semibold text-slate-700 block mb-1">Teléfono del Cónyuge:</label>
                        <input
                          type="text"
                          value={formData.spousePhone}
                          onChange={(e) => setFormData({ ...formData, spousePhone: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-800"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Tax Residence FATCA */}
                {(formType === 'RESIDENCIA_FISCAL' || formType === 'INFORMACION_BASICA') && (
                  <div>
                    <h5 className="font-bold text-[#0D2744] text-xs uppercase tracking-wide border-b border-slate-200 pb-1.5 mb-3">
                      Residencia Fiscal (FATCA / CRS)
                    </h5>
                    <div className="space-y-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.isUsPersonForTax}
                          onChange={(e) => setFormData({ ...formData, isUsPersonForTax: e.target.checked })}
                          className="rounded text-[#0D2744]"
                        />
                        <span className="font-semibold text-slate-800">
                          ¿Es una persona estadounidense (US Person) para fines fiscales?
                        </span>
                      </label>
                      {formData.isUsPersonForTax && (
                        <div className="pl-6 pt-1">
                          <label className="font-medium text-slate-700 block mb-1">Número de Identificación Tributaria EE.UU. (SSN/ITIN):</label>
                          <input
                            type="text"
                            value={formData.usTaxId}
                            onChange={(e) => setFormData({ ...formData, usTaxId: e.target.value })}
                            className="w-64 bg-white border border-slate-300 rounded px-3 py-1.5"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Licitud de Fondos Specifics */}
                {(formType === 'LICITUD_FONDOS' || formType === 'INFORMACION_BASICA') && (
                  <div>
                    <h5 className="font-bold text-[#0D2744] text-xs uppercase tracking-wide border-b border-slate-200 pb-1.5 mb-3">
                      Declaración de Origen Lícito de Fondos (UAFE ≥ $10,000)
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="font-semibold text-slate-700 block mb-1">Procedencia del Dinero:</label>
                        <select
                          value={formData.fundOrigin}
                          onChange={(e) => setFormData({ ...formData, fundOrigin: e.target.value as any })}
                          className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-800"
                        >
                          <option value="Ahorros / Sueldo">Ahorros / Sueldo de Dependiente</option>
                          <option value="Rendimientos / Negocio">Rendimientos Comerciales / Negocio</option>
                          <option value="Venta de Inmueble">Venta de Inmueble (Escritura inscrita)</option>
                          <option value="Venta de Vehículo">Venta de Vehículo (Carta notariada)</option>
                          <option value="Donación">Donación (Escritura y SRI)</option>
                          <option value="Herencia">Herencia (Posesión efectiva / Testamento)</option>
                          <option value="Préstamo Personal">Préstamo Personal / Contrato de Mutuo</option>
                          <option value="Extraordinario (Oficial Cumplimiento)">Extraordinario (Oficial Cumplimiento)</option>
                        </select>
                      </div>
                      <div>
                        <label className="font-semibold text-slate-700 block mb-1">Detalle Específico de la Actividad:</label>
                        <input
                          type="text"
                          value={formData.fundOriginDetails}
                          onChange={(e) => setFormData({ ...formData, fundOriginDetails: e.target.value })}
                          placeholder="Ej. Ahorros y utilidades comerciales"
                          className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-800"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Débito Bancario Specifics */}
                {formType === 'DEBITO_AUTOMATICO' && (
                  <div>
                    <h5 className="font-bold text-[#0D2744] text-xs uppercase tracking-wide border-b border-slate-200 pb-1.5 mb-3">
                      Datos de la Cuenta para Débito Automático
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="font-semibold text-slate-700 block mb-1">Institución Bancaria:</label>
                        <input
                          type="text"
                          value={formData.bankInstitution}
                          onChange={(e) => setFormData({ ...formData, bankInstitution: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2"
                        />
                      </div>
                      <div>
                        <label className="font-semibold text-slate-700 block mb-1">Tipo de Cuenta:</label>
                        <select
                          value={formData.accountType}
                          onChange={(e) => setFormData({ ...formData, accountType: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2"
                        >
                          <option value="Corriente">Corriente</option>
                          <option value="Ahorros">Ahorros</option>
                        </select>
                      </div>
                      <div>
                        <label className="font-semibold text-slate-700 block mb-1">Número de Cuenta:</label>
                        <input
                          type="text"
                          value={formData.accountNumber}
                          onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 font-mono font-bold"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Save and Generate Button */}
                <div className="pt-4 border-t flex justify-end gap-3">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#0D2744] hover:bg-[#071729] text-white rounded-xl text-xs font-bold shadow-md flex items-center gap-2 transition"
                  >
                    <Save className="w-4 h-4 text-[#C5D3C5]" />
                    Guardar Datos en el Sistema & Generar PDF Oficial
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* MODO 2: GENERATED OFFICIAL PDF VIEW READY FOR SIGNING */}
          {modalMode === 'preview_pdf' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-8 border border-slate-300 shadow-lg text-slate-900 leading-relaxed font-serif text-xs">
                {/* Official Letterhead */}
                <div className="flex justify-between items-start border-b-2 border-[#0D2744] pb-4 mb-6">
                  <div>
                    <h2 className="text-2xl font-black tracking-tight text-[#0D2744] font-serif">COSTASOL</h2>
                    <p className="text-[10px] text-slate-600 tracking-widest uppercase">CIUDAD QUE RESPIRA • DESARROLLO INMOBILIARIO</p>
                    <p className="text-[10px] text-slate-500 font-sans mt-0.5">Constructora Thalía Victoria S.A. • Km 19 Vía a la Costa, Guayaquil</p>
                  </div>
                  <div className="text-right font-sans">
                    <span className="inline-block bg-[#FDF6E9] text-[#0D2744] text-[10px] px-2.5 py-1 rounded font-bold border border-[#C5D3C5]">
                      DOCUMENTO OFICIAL GENERADO
                    </span>
                    <p className="text-[10px] text-slate-500 mt-1">Guayaquil, {new Date().toLocaleDateString('es-EC')}</p>
                    <p className="text-[10px] font-mono text-slate-600 font-bold">{quotation.proformaNumber}-DOC</p>
                  </div>
                </div>

                {/* Content with all populated and newly filled fields */}
                <div className="space-y-4 font-sans text-xs">
                  <div className="bg-[#FDF6E9] p-3 rounded-lg border border-[#EFE4D0] font-bold text-center text-[#0D2744] uppercase tracking-wide">
                    {getFormTitle()}
                  </div>

                  <div className="space-y-2 leading-relaxed">
                    <p>
                      En la ciudad de Guayaquil, a los {new Date().toLocaleDateString('es-EC')}, comparece el/la señor(a) <strong className="text-[#0D2744] underline">{formData.fullName}</strong>, 
                      con cédula de identidad/RUC N° <strong className="text-[#0D2744]">{formData.identification}</strong>, de estado civil {formData.civilStatus}, 
                      domiciliado(a) en {formData.address}, cantón {formData.city}, provincia de {formData.province}, 
                      teléfono {formData.phone}, correo {formData.email}.
                    </p>

                    {formData.spouseName && (
                      <p>
                        Conjuntamente con su cónyuge <strong className="text-slate-900">{formData.spouseName}</strong>, con cédula de ciudadanía N° <strong className="text-slate-900">{formData.spouseIdentification}</strong>.
                      </p>
                    )}

                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 my-3 space-y-1 text-[11px]">
                      <span className="font-bold text-[#0D2744] block">INDIVIDUALIZACIÓN DEL INMUEBLE OBJETO DEL INSTRUMENTO:</span>
                      <p>• <strong>Proyecto / Urbanización:</strong> CostaSol — Etapa {quotation.stage}</p>
                      <p>• <strong>Modelo & Ubicación:</strong> {quotation.model} ({quotation.propertyType}) — {quotation.unitCode} (Manzana {quotation.manzana}, Solar {quotation.solar})</p>
                      <p>• <strong>Área Útil:</strong> {quotation.usefulAreaM2} m² | <strong>Precio de Venta Final:</strong> USD $ {quotation.finalSalePrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
                      <p>• <strong>Valor de Reserva Acreditado:</strong> USD $ {quotation.reservationAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })} en cuenta corriente de {stageBank.fideicomisoName}</p>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 my-3 space-y-1 text-[11px]">
                      <span className="font-bold text-[#0D2744] block">DECLARACIONES ESPECÍFICAS COMPLETADAS EN EL SISTEMA:</span>
                      <p>• <strong>Origen y Justificación de Fondos:</strong> {formData.fundOrigin} ({formData.fundOriginDetails})</p>
                      <p>• <strong>Residencia Fiscal FATCA:</strong> {formData.isUsPersonForTax ? `SÍ (US Tax ID: ${formData.usTaxId})` : 'NO es US Person'}</p>
                      {formType === 'DEBITO_AUTOMATICO' && (
                        <p>• <strong>Débito Autorizado:</strong> Cuenta {formData.accountType} N° {formData.accountNumber} de {formData.bankInstitution} hacia Cta. {stageBank.accountNumber} de Banco Internacional.</p>
                      )}
                    </div>

                    <p className="text-[11px] text-slate-600 italic">
                      Las partes ratifican que los datos consignados en el presente instrumento son verídicos, exactos y completos, autorizando su verificación ante organismos de control, la UAFE y el Fideicomiso Mercantil CostaSol.
                    </p>
                  </div>

                  {/* Signatures Row */}
                  <div className="grid grid-cols-2 gap-8 pt-8 mt-6 border-t border-slate-200">
                    <div className="text-center font-sans">
                      <div className="h-16 border-b border-dashed border-slate-300 flex items-center justify-center">
                        <span className="text-[11px] text-slate-400 font-mono">Ing. Carlos Henriques Aycart</span>
                      </div>
                      <p className="text-xs font-bold text-[#0D2744] mt-1.5">CONSTRUCTORA THALÍA VICTORIA S.A.</p>
                      <p className="text-[10px] text-slate-500">PROMOTORA COSTASOL</p>
                    </div>

                    <div className="text-center font-sans">
                      <div className="h-16 border-b border-dashed border-slate-300 flex items-center justify-center">
                        {isSigned || caseData.documents.find(d => d.digitalFormType === formType)?.signedElectronically ? (
                          <div className="text-emerald-800 font-serif italic text-base flex items-center gap-1 font-bold">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {formData.fullName}
                          </div>
                        ) : (
                          <span className="text-xs text-[#C37D86] font-medium">Pendiente de firma del cliente</span>
                        )}
                      </div>
                      <p className="text-xs font-bold text-[#0D2744] mt-1.5">{formData.fullName}</p>
                      <p className="text-[10px] text-slate-500">C.C. {formData.identification} (CLIENTE)</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Electronic Signature Panel */}
              {showSignPanel && (
                <div className="bg-[#FDF6E9] border border-[#C5D3C5] rounded-xl p-5 animate-in slide-in-from-bottom duration-200 shadow-md">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <PenTool className="w-4 h-4 text-[#0D2744]" />
                      <span className="text-xs font-bold text-[#0D2744]">Firma Electrónica / Digital del Documento</span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setSignatureMode('type')}
                        className={`text-xs px-2.5 py-1 rounded font-medium transition ${
                          signatureMode === 'type' ? 'bg-[#0D2744] text-white' : 'bg-white text-slate-700 border'
                        }`}
                      >
                        Nombre Tipografiado
                      </button>
                      <button
                        onClick={() => setSignatureMode('draw')}
                        className={`text-xs px-2.5 py-1 rounded font-medium transition ${
                          signatureMode === 'draw' ? 'bg-[#0D2744] text-white' : 'bg-white text-slate-700 border'
                        }`}
                      >
                        Trazar Firma
                      </button>
                    </div>
                  </div>

                  {signatureMode === 'type' ? (
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={signatureText}
                        onChange={(e) => setSignatureText(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm font-serif italic text-slate-800"
                        placeholder="Nombre completo"
                      />
                      <p className="text-[11px] text-slate-500">
                        Se estampará constancia de firma con sello temporal {new Date().toLocaleString('es-EC')}.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="border border-slate-300 rounded bg-white relative">
                        <canvas
                          ref={canvasRef}
                          width={600}
                          height={100}
                          className="w-full cursor-crosshair touch-none h-24"
                          onMouseDown={startDrawing}
                          onMouseMove={draw}
                          onMouseUp={stopDrawing}
                          onMouseLeave={stopDrawing}
                        />
                        <button
                          onClick={clearCanvas}
                          className="absolute top-2 right-2 text-slate-400 hover:text-slate-600 p-1"
                          title="Borrar trazo"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[11px] text-slate-500">Dibuje su firma con el puntero o pantalla táctil.</p>
                    </div>
                  )}

                  <div className="flex justify-end gap-2 mt-4">
                    <button
                      onClick={() => setShowSignPanel(false)}
                      className="px-3 py-1.5 text-xs text-slate-600 hover:text-slate-900"
                    >
                      Cancelar
                    </button>
                    <button
                      onClick={handleConfirmSignature}
                      className="px-4 py-1.5 text-xs font-bold bg-[#0D2744] hover:bg-[#071729] text-white rounded-lg flex items-center gap-1.5 shadow-sm transition"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-[#C5D3C5]" /> Validar y Estampar Firma Digital
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

        {/* Bottom Footer Actions */}
        <div className="bg-white px-6 py-3.5 border-t border-[#EFE4D0] flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            {modalMode === 'preview_pdf' && (
              <button
                onClick={() => setModalMode('edit_fields')}
                className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition flex items-center gap-1.5"
              >
                <Edit3 className="w-3.5 h-3.5" /> Modificar Datos
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {modalMode === 'preview_pdf' && !isSigned && (
              <button
                onClick={() => setShowSignPanel(true)}
                className="px-4 py-2 text-xs font-bold bg-[#0D2744] hover:bg-[#071729] text-white rounded-xl flex items-center gap-1.5 shadow-sm transition"
              >
                <PenTool className="w-3.5 h-3.5 text-[#C5D3C5]" /> Firmar Electrónicamente
              </button>
            )}

            {modalMode === 'preview_pdf' && (
              <button
                onClick={handlePrint}
                className="px-3.5 py-2 text-xs font-semibold bg-[#FDF6E9] hover:bg-[#FAF2E4] border border-[#EFE4D0] text-[#0D2744] rounded-xl flex items-center gap-1.5 transition"
              >
                <Printer className="w-3.5 h-3.5" /> Imprimir / Descargar PDF
              </button>
            )}

            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl transition"
            >
              Cerrar
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
