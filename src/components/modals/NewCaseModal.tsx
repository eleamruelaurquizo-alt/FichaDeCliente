import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FichaClientCase, PropertyType, StageName, BuyerType, CivilStatus, EmploymentType } from '../../types';
import { X, Building2, User, PlusCircle, CheckCircle2 } from 'lucide-react';

interface NewCaseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NewCaseModal: React.FC<NewCaseModalProps> = ({ isOpen, onClose }) => {
  const { createNewCase } = useApp();

  const [buyerType, setBuyerType] = useState<BuyerType>('Persona Natural');
  const [fullName, setFullName] = useState('');
  const [identification, setIdentification] = useState('');
  const [phone, setPhone] = useState('099');
  const [email, setEmail] = useState('');
  const [monthlyIncome, setMonthlyIncome] = useState(3800);
  const [civilStatus, setCivilStatus] = useState<CivilStatus>('Casado/a');
  const [employmentType, setEmploymentType] = useState<EmploymentType>('Dependiente');
  
  // Spouse or Legal rep
  const [spouseName, setSpouseName] = useState('');
  const [spouseId, setSpouseId] = useState('');
  
  // Property
  const [stage, setStage] = useState<StageName>('Catania');
  const [propertyType, setPropertyType] = useState<PropertyType>('Casa');
  const [model, setModel] = useState('Villa Modelo Bora');
  const [unitCode, setUnitCode] = useState('Mz. 7140 Solar 12');
  const [salePrice, setSalePrice] = useState(165000);
  const [reservationAmount, setReservationAmount] = useState(2000);
  const [deliveryDate, setDeliveryDate] = useState('2028-06-30');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !identification) {
      alert('Por favor complete los campos requeridos de identificación.');
      return;
    }

    const newId = 'case-' + Date.now();
    const newCase: FichaClientCase = {
      id: newId,
      code: `FCH-CS-${new Date().getFullYear()}-${Math.floor(Math.random() * 900 + 100)}`,
      createdAt: new Date().toISOString().slice(0, 10),
      currentStep: 'RESERVA_PAGADA',
      customer: {
        id: 'cust-' + Date.now(),
        buyerType,
        fullName,
        identification,
        phone,
        email,
        averageMonthlyIncome: monthlyIncome,
        civilStatus,
        employmentType,
        address: 'Vía a la Costa, Guayaquil',
        city: 'Guayaquil',
        province: 'Guayas',
        nationality: 'Ecuatoriana',
        spouseName: spouseName || undefined,
        spouseIdentification: spouseId || undefined,
        fundOrigin: 'Ahorros / Sueldo',
        fundOriginDetails: 'Actividades profesionales legítimas.',
      },
      quotation: {
        proformaNumber: `0000${Math.floor(Math.random() * 8000 + 2000)}`,
        emissionDate: new Date().toISOString().slice(0, 10),
        expirationDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
        advisorName: 'Ejecutivo Comercial CostaSol',
        stage,
        propertyType,
        unitCode,
        manzana: unitCode.split(' ')[1] || '7140',
        solar: unitCode.split(' ')[3] || '12',
        model,
        usefulAreaM2: 120,
        privateAreaM2: 145,
        listPrice: salePrice,
        grantedDiscount: 0,
        finalSalePrice: salePrice,
        reservationAmount,
        reservationDate: new Date().toISOString().slice(0, 10),
        reservationPaymentMethod: 'Transferencia',
        downPaymentPercent: 30,
        downPaymentTotal: salePrice * 0.3,
        installmentsCount: 18,
        installmentsSchedule: [
          { number: 0, label: 'Reserva', dueDate: new Date().toISOString().slice(0, 10), amount: reservationAmount, status: 'PAGADO', paidDate: new Date().toISOString().slice(0, 10) },
          { number: 1, label: 'Cuota Entrada 0', dueDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10), amount: (salePrice * 0.3) - reservationAmount, status: 'PENDIENTE' }
        ],
        financedBank: 'Banco Pichincha',
        financedAmount: salePrice * 0.7,
        referentialInterestRate: 8.45,
        creditTermYears: 20,
        estimatedMonthlyCreditQuota: 950,
        customAdditions: [],
        estimatedDeliveryDate: deliveryDate,
      },
      documents: [
        { id: 'doc-k1-1', name: '1. Copia de Cédula y Votación', kit: 1, category: 'identidad', status: 'PENDIENTE', requiredFor: ['Dependiente', 'Independiente', 'Persona Jurídica'] },
        { id: 'doc-k1-2', name: '2. Proforma Aprobada', kit: 1, category: 'financiero', status: 'APROBADO', requiredFor: ['Dependiente', 'Independiente', 'Persona Jurídica'] },
        { id: 'doc-k1-3', name: '3. Comprobante de Transacción Reserva', kit: 1, category: 'financiero', status: 'PENDIENTE', requiredFor: ['Dependiente', 'Independiente', 'Persona Jurídica'] },
        { id: 'doc-k1-4', name: '4. Recibo Provisional por Pago de Reserva', kit: 1, category: 'legal', status: 'PENDIENTE', isDigitalForm: true, digitalFormType: 'RECIBO_PROVISIONAL', requiredFor: ['Dependiente', 'Independiente', 'Persona Jurídica'] },
        { id: 'doc-k1-5', name: '5. Carta de Intención de Compra', kit: 1, category: 'legal', status: 'PENDIENTE', isDigitalForm: true, digitalFormType: 'CARTA_INTENCION', requiredFor: ['Dependiente', 'Independiente', 'Persona Jurídica'] },
        { id: 'doc-k2-6', name: '6. Auto Certificación de Residencia Fiscal', kit: 2, category: 'financiero', status: 'PENDIENTE', isDigitalForm: true, digitalFormType: 'RESIDENCIA_FISCAL', requiredFor: ['Dependiente', 'Independiente', 'Persona Jurídica'] },
        { id: 'doc-k2-7', name: '7. Formulario de Información Básica', kit: 2, category: 'financiero', status: 'PENDIENTE', isDigitalForm: true, digitalFormType: 'INFORMACION_BASICA', requiredFor: ['Dependiente', 'Independiente', 'Persona Jurídica'] },
        { id: 'doc-k2-8', name: '8. Declaración de Origen Lícito Recursos (>= $10k)', kit: 2, category: 'fondos', status: 'PENDIENTE', isDigitalForm: true, digitalFormType: 'LICITUD_FONDOS', minTransactionAmount: 10000, requiredFor: ['Dependiente', 'Independiente', 'Persona Jurídica'] },
      ],
      equifax: {
        status: 'PENDIENTE',
        score: 0,
        category: 'BUENO',
        debtDirectTotal: 0,
        debtIndirectTotal: 0,
        lateDaysMax: 0,
        requiresCreditMeeting: false,
      },
      design: {
        planos00Status: 'PENDIENTE',
        architectName: 'Jefe de Diseño CostaSol',
        customRequirementsConsidered: [],
        planosConstruccionStatus: 'PENDIENTE',
        licitacionStatus: 'PENDIENTE',
      },
      legal: {
        minutaPromesaGenerated: false,
        minutaAdhesionGenerated: false,
        legalReviewStatus: 'PENDIENTE',
        notaryOffice: 'Notaría Octogésima Primera de Guayaquil',
        notaryFeeCalculated: 345.50,
        notaryFeePaid: false,
        notarizedDeedStatus: 'PENDIENTE',
        originalDocsDeliveredToTrust: false,
      },
      works: {
        fechaEstimadaEntrega: deliveryDate,
        fechaMetaBien: '',
        fechaPrimeraPreCalificacion: '',
        fechaValidacionCredito: '',
        isFofisAlertTriggered: false,
        primeraPreCalificacionStatus: 'PENDIENTE',
        segundaPreCalificacionStatus: 'PENDIENTE',
        gerenteFinancieroAprobacion: 'PENDIENTE',
        validacionCreditoStatus: 'PENDIENTE',
      },
      acabados: {
        isEligible: propertyType !== 'Terreno',
        deadlineMonthsPrior: 18,
        paymentDueMonthsPrior: 12,
        paymentDueDate: '',
        status: 'PENDIENTE',
        selectedPackage: 'Standard',
        cabinetColor: 'Blanco Nevado',
        countertopMaterial: 'Granito Negro San Gabriel',
        floorTile: 'Porcelanato Beige Brillante',
        additionalAddons: [],
        totalAddonsInvestment: 0,
        registeredInAccountingStatement: false,
      },
      debito: {
        status: 'NO_SOLICITADO',
        bankName: 'Banco Pichincha',
        accountType: 'Corriente',
        accountNumber: '',
        fideicomisoAccount: `${stage} - Banco Internacional`,
      },
      desistimiento: {
        caseType: null,
        status: 'NINGUNO',
        reservationRefundAmount: reservationAmount,
        refundMaxDaysSla: 30,
        tentativeRefundDays: 15,
        inventoryLotReleased: false,
        installmentsPaidTotal: reservationAmount,
        constructionStarted: false,
        daysSincePromise: 0,
        penaltyPercentageConfigured: 5,
        penaltyAmountCalculated: 0,
        finalRefundEstimated: reservationAmount,
        refundTimingType: 'AL_REGULARIZAR',
        notarizedRestitucionStatus: 'PENDIENTE',
        unpaidInstallmentsCount: 0,
        unpaidTotalAmount: 0,
        warningNoticeSent: false,
      },
      notes: [
        {
          id: 'note-init',
          author: 'Ejecutivo Comercial',
          role: 'comercial',
          text: 'Ficha del Cliente creada a partir de cotización aprobada.',
          createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
        }
      ],
    };

    createNewCase(newCase);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-200">
        <div className="bg-gradient-to-r from-emerald-900 to-teal-900 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-emerald-300" />
            <h3 className="font-bold text-sm">Nueva Ficha de Cliente (Post-Cotización Aprobada)</h3>
          </div>
          <button onClick={onClose} className="text-slate-300 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 max-h-[75vh] overflow-y-auto space-y-4 text-xs">
          {/* Buyer Type */}
          <div className="flex gap-4 p-3 bg-slate-50 rounded-lg border border-slate-200">
            <label className="flex items-center gap-2 font-semibold cursor-pointer">
              <input
                type="radio"
                name="buyerType"
                checked={buyerType === 'Persona Natural'}
                onChange={() => setBuyerType('Persona Natural')}
                className="text-emerald-800"
              />
              <span>Persona Natural</span>
            </label>
            <label className="flex items-center gap-2 font-semibold cursor-pointer">
              <input
                type="radio"
                name="buyerType"
                checked={buyerType === 'Empresa'}
                onChange={() => setBuyerType('Empresa')}
                className="text-emerald-800"
              />
              <span>Empresa / Persona Jurídica</span>
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-700 block mb-1">
                {buyerType === 'Persona Natural' ? 'Nombre Completo del Cliente:' : 'Razón Social de la Empresa:'}
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                placeholder="Ej. Carlos Javier Andrade"
                className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-1.5"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">
                {buyerType === 'Persona Natural' ? 'Cédula / Pasaporte:' : 'RUC de la Compañía:'}
              </label>
              <input
                type="text"
                value={identification}
                onChange={(e) => setIdentification(e.target.value)}
                required
                placeholder="09..."
                className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-1.5"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Celular:</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-1.5"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Correo Electrónico:</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="cliente@correo.com"
                className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-1.5"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Ingreso Promedio ($):</label>
              <input
                type="number"
                value={monthlyIncome}
                onChange={(e) => setMonthlyIncome(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-1.5 font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Relación Laboral:</label>
              <select
                value={employmentType}
                onChange={(e) => setEmploymentType(e.target.value as any)}
                className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-1.5"
              >
                <option value="Dependiente">Bajo Relación de Dependencia</option>
                <option value="Independiente">Profesional Independiente / Negocio</option>
                <option value="Persona Jurídica">Persona Jurídica (Sociedad)</option>
              </select>
            </div>
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Estado Civil:</label>
              <select
                value={civilStatus}
                onChange={(e) => setCivilStatus(e.target.value as any)}
                className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-1.5"
              >
                <option value="Soltero/a">Soltero/a</option>
                <option value="Casado/a">Casado/a</option>
                <option value="Unión Libre">Unión Libre</option>
                <option value="Divorciado/a">Divorciado/a</option>
                <option value="Viudo/a">Viudo/a</option>
              </select>
            </div>
          </div>

          {/* Property Section */}
          <div className="border-t pt-3 space-y-3">
            <span className="font-bold text-emerald-900 block uppercase">Inmueble & Reserva Cotizada</span>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Etapa CostaSol:</label>
                <select
                  value={stage}
                  onChange={(e) => setStage(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-1.5 font-bold text-emerald-900"
                >
                  <option value="Catania">Catania</option>
                  <option value="Davos">Davos</option>
                  <option value="Basilea">Basilea</option>
                  <option value="Estanzza">Estanzza</option>
                  <option value="Arienzo">Arienzo</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Tipo de Bien:</label>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-1.5"
                >
                  <option value="Casa">Casa</option>
                  <option value="Departamento">Departamento</option>
                  <option value="Terreno">Terreno Urbanizado</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Modelo / Unidad:</label>
                <input
                  type="text"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-1.5"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Ubicación (Mz/Solar):</label>
                <input
                  type="text"
                  value={unitCode}
                  onChange={(e) => setUnitCode(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-1.5"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Precio Final ($):</label>
                <input
                  type="number"
                  value={salePrice}
                  onChange={(e) => setSalePrice(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-1.5 font-bold text-emerald-900"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Valor Reserva ($):</label>
                <input
                  type="number"
                  value={reservationAmount}
                  onChange={(e) => setReservationAmount(parseFloat(e.target.value) || 2000)}
                  className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-1.5 font-bold"
                />
              </div>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Fecha Estimada de Entrega (Vencimiento proforma):</label>
              <input
                type="date"
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-1.5 font-semibold text-slate-900"
              />
            </div>
          </div>

          <div className="pt-4 border-t flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded font-medium"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded font-bold shadow-xs transition"
            >
              Crear Ficha de Cliente
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
