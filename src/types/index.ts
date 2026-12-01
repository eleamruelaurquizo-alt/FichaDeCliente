export type PropertyType = 'Casa' | 'Departamento' | 'Terreno';

export type StageName = 'Catania' | 'Davos' | 'Basilea' | 'Estanzza' | 'Arienzo';

export type BuyerType = 'Persona Natural' | 'Empresa';

export type CivilStatus = 'Soltero/a' | 'Casado/a' | 'Unión Libre' | 'Divorciado/a' | 'Viudo/a';

export type EmploymentType = 'Dependiente' | 'Independiente' | 'Persona Jurídica';

export type FundOriginType = 
  | 'Ahorros / Sueldo'
  | 'Venta de Inmueble' 
  | 'Venta de Vehículo' 
  | 'Donación' 
  | 'Herencia' 
  | 'Préstamo Personal' 
  | 'Rendimientos / Negocio'
  | 'Extraordinario (Oficial Cumplimiento)';

export type WorkflowStep =
  | 'COTIZACION_APROBADA'
  | 'RESERVA_PAGADA'
  | 'DOCS_FULL_KIT_1'
  | 'DOCS_FULL_KIT_2'
  | 'REVISION_FIDEICOMISO'
  | 'MINUTAS_ELABORADAS'
  | 'VALIDACION_LEGAL'
  | 'FIRMA_PROMESA'
  | 'FIRMA_CLIENTE_COORDINADA'
  | 'PROMESA_NOTARIZADA'
  | 'PRIMERA_PRECALIF_CREDITO'
  | 'PLANOS_CONSTRUCCION'
  | 'LICITACION_CONTRATAR'
  | 'SEGUNDA_PRECALIF_CREDITO'
  | 'APROBACION_FINANCIERA_CONSTRUCCION'
  | 'ELECCION_ACABADOS'
  | 'VALIDACION_CREDITO_FINAL'
  | 'ENTREGA_DEL_BIEN'
  | 'DESISTIMIENTO_CASO_1'
  | 'DESISTIMIENTO_CASO_2'
  | 'DESISTIMIENTO_CASO_3';

export type UserRole =
  | 'comercial'      // Ejecutivo Comercial
  | 'credito'        // Analista Crédito y Cobranza
  | 'diseno'         // Jefe de Diseño & Presupuestos
  | 'legal'          // Asistente Legal
  | 'fideicomiso'    // Fiduciaria / Oficial Fideicomiso
  | 'financiero'     // Gerente Financiero Administrativo
  | 'sac'            // Asesor SAC (Servicio al Cliente)
  | 'cliente';       // Portal del Comprador

export interface DocumentItem {
  id: string;
  name: string;
  kit: 1 | 2;
  category: 'identidad' | 'financiero' | 'legal' | 'laboral' | 'fondos';
  status: 'PENDIENTE' | 'CARGADO' | 'APROBADO' | 'RECHAZADO';
  uploadedAt?: string;
  fileUrl?: string;
  isDigitalForm?: boolean;
  digitalFormType?: 
    | 'INFORMACION_BASICA' 
    | 'RESIDENCIA_FISCAL' 
    | 'LICITUD_FONDOS' 
    | 'RECIBO_PROVISIONAL' 
    | 'CARTA_INTENCION' 
    | 'DEBITO_AUTOMATICO'
    | 'ACTA_ACABADOS'
    | 'CARTA_DESISTIMIENTO'
    | 'MINUTA_PROMESA'
    | 'MINUTA_ADHESION_FIDEICOMISO'
    | 'MINUTA_RESTITUCION';
  observations?: string;
  signedElectronically?: boolean;
  requiredFor: EmploymentType[];
  minTransactionAmount?: number; // e.g. 10000 for funds
}

export interface Installment {
  number: number;
  label: string;
  dueDate: string;
  amount: number;
  status: 'PAGADO' | 'PENDIENTE' | 'EN_MORA';
  paidDate?: string;
  paymentMethod?: string;
}

export interface CustomerData {
  id: string;
  buyerType: BuyerType;
  fullName: string;
  identification: string; // Cédula o RUC
  phone: string;
  email: string;
  averageMonthlyIncome: number;
  age?: number;
  civilStatus?: CivilStatus;
  employmentType: EmploymentType;
  isPublicSectorWorker?: boolean;
  
  // Natural person extras
  birthDate?: string;
  address: string;
  city: string;
  province: string;
  nationality: string;
  workplace?: string;
  jobPosition?: string;

  // Spouse info if married
  spouseName?: string;
  spouseIdentification?: string;
  spouseAge?: number;
  spousePhone?: string;
  spouseEmail?: string;
  spouseJob?: string;

  // Company info if Empresa
  companyName?: string;
  legalRepresentativeName?: string;
  legalRepresentativeId?: string;
  legalRepresentativeAge?: number;
  legalRepresentativePosition?: string;
  legalRepresentativePhone?: string;
  legalRepresentativeEmail?: string;

  // Tax residence
  isUsPersonForTax?: boolean;
  usTaxId?: string;
  taxResidentOtherCountries?: boolean;
  otherTaxCountries?: string[];

  // Funds origin details
  fundOrigin: FundOriginType;
  fundOriginDetails?: string;
  fundProofUploaded?: boolean;
}

export interface QuotationData {
  proformaNumber: string;
  status?: 'GENERADA' | 'APROBADA' | 'RESERVADA' | 'ANULADA';
  snapshotDate?: string;
  emissionDate: string;
  expirationDate: string;
  advisorName: string;
  stage: StageName;
  propertyType: PropertyType;
  unitCode: string; // e.g. "Torre A, PB-E" o "Mz 7130 Solar 9"
  manzana: string;
  solar: string;
  model: string;
  usefulAreaM2: number;
  privateAreaM2: number;
  landAreaM2?: number;
  parkingNumbers?: string;
  
  listPrice: number;
  grantedDiscount: number;
  finalSalePrice: number;
  
  reservationAmount: number;
  reservationDate?: string;
  reservationPaymentMethod?: 'Transferencia' | 'Cheque' | 'Tarjeta de Crédito';
  reservationBank?: string;
  reservationRef?: string;
  
  downPaymentPercent: number; // e.g. 30% or 32.5%
  downPaymentTotal: number;
  installmentsCount: number;
  installmentsSchedule: Installment[];
  
  financedBank: string;
  financedAmount: number;
  referentialInterestRate: number;
  creditTermYears: number;
  estimatedMonthlyCreditQuota: number;
  
  customAdditions: {
    name: string;
    cost: number;
    notes?: string;
  }[];

  estimatedDeliveryDate: string; // e.g. "2026-12-15"
}

export interface EquifaxEvaluation {
  status: 'PENDIENTE' | 'CONSULTADO';
  score: number; // 0 to 999
  category: 'EXCELENTE' | 'BUENO' | 'REGULAR' | 'RIESGOSO';
  evaluationDate?: string;
  debtDirectTotal: number;
  debtIndirectTotal: number;
  lateDaysMax: number;
  requiresCreditMeeting: boolean; // if score < 600
  meetingScheduledDate?: string;
  meetingCompleted?: boolean;
  cartaCompromisoSigned?: boolean;
  cartaCompromisoUrl?: string;
  recommendationNotes?: string;
}

export interface DesignMilestone {
  planos00Status: 'PENDIENTE' | 'EN_PROCESO' | 'CARGADO' | 'APROBADO';
  planos00Url?: string;
  planos00Date?: string;
  architectName: string;
  customRequirementsConsidered: string[];
  planosConstruccionStatus: 'PENDIENTE' | 'CARGADO' | 'APROBADO';
  planosConstruccionUrl?: string;
  planosConstruccionDate?: string;
  licitacionStatus: 'PENDIENTE' | 'LISTA_PARA_CONTRATAR';
  licitacionDate?: string;
}

export interface LegalMilestone {
  minutaPromesaGenerated: boolean;
  minutaAdhesionGenerated: boolean;
  legalReviewStatus: 'PENDIENTE' | 'OBSERVADA' | 'APROBADO_OK';
  legalObservations?: string;
  clientSigningAppointment?: string;
  clientSignedDate?: string;
  notaryOffice: string; // e.g. "Notaría Octogésima Primera de Guayaquil"
  notaryFeeCalculated: number;
  notaryFeePaid: boolean;
  notarizedDeedStatus: 'PENDIENTE' | 'NOTARIZADO';
  notarizedDeedUrl?: string;
  originalDocsDeliveredToTrust: boolean;
  registeredDeliveryDate?: string;
}

export interface WorksMilestone {
  fechaEstimadaEntrega: string;
  fechaMetaBien: string; // Entrega - 45 días
  fechaPrimeraPreCalificacion: string; // Meta - 15 meses (Casa/Depto) o - 11 meses (Terreno)
  isFofisAlertTriggered: boolean; // if Fecha Meta < 12 meses
  primeraPreCalificacionStatus: 'PENDIENTE' | 'APROBADA' | 'RECHAZADA';
  primeraPreCalificacionDate?: string;
  primeraCartaRecomendacionUrl?: string;
  reintentoPreCalificacionStatus?: 'PENDIENTE' | 'APROBADO' | 'RECHAZADO';
  
  segundaPreCalificacionStatus: 'PENDIENTE' | 'APROBADA' | 'RECHAZADA';
  segundaPreCalificacionDate?: string;
  segundaCartaRecomendacionUrl?: string;
  
  gerenteFinancieroAprobacion: 'PENDIENTE' | 'SI' | 'NO';
  gerenteFinancieroDate?: string;
  
  fechaValidacionCredito: string; // Meta - 6 meses
  validacionCreditoStatus: 'PENDIENTE' | 'EN_PROCESO' | 'VALIDADO';
}

export interface AcabadosSelection {
  isEligible: boolean; // Casas y Deptos
  deadlineMonthsPrior: number; // 18 months prior to delivery
  paymentDueMonthsPrior: number; // 12 months prior
  paymentDueDate: string;
  status: 'PENDIENTE' | 'EN_PROCESO' | 'CONFIRMADO_FIRMADO';
  selectedPackage: 'Standard' | 'Luxury Elegance' | 'Modern Minimalist';
  cabinetColor: 'Blanco Nevado' | 'Madera Roble Claro' | 'Gris Grafito Oscuro';
  countertopMaterial: 'Granito Negro San Gabriel' | 'Cuarzo Krion Blanco' | 'Mármol Travertino';
  floorTile: 'Porcelanato 60x60 Gris Satinado' | 'Porcelanato Beige Brillante' | 'Madera Cerámica Antideslizante';
  additionalAddons: {
    id: string;
    name: string;
    price: number;
    selected: boolean;
  }[];
  totalAddonsInvestment: number;
  actaFirmadaUrl?: string;
  registeredInAccountingStatement: boolean;
}

export interface DebitoAutomaticoConfig {
  status: 'NO_SOLICITADO' | 'SOLICITADO' | 'FIRMADO_ACTIVO';
  bankName: string;
  accountType: 'Ahorros' | 'Corriente';
  accountNumber: string;
  fideicomisoAccount: string;
  signedDate?: string;
  formDocumentUrl?: string;
}

export interface DesistimientoData {
  caseType: 'CASO_1' | 'CASO_2' | 'CASO_3' | null;
  requestDate?: string;
  reason?: string;
  status: 'NINGUNO' | 'EN_REVISION' | 'SIMULACION_RENEGOCIACION' | 'APROBADO' | 'TERMINADO_PAGADO';
  
  // Case 1 specific
  reservationRefundAmount: number;
  refundMaxDaysSla: number;
  tentativeRefundDays: number;
  inventoryLotReleased: boolean;
  refundPaymentProofUrl?: string;
  clientExitNotificationSent?: boolean;
  
  // Case 2 specific (Promesa firmada)
  installmentsPaidTotal: number;
  constructionStarted: boolean;
  daysSincePromise: number;
  penaltyPercentageConfigured: number;
  penaltyAmountCalculated: number;
  finalRefundEstimated: number;
  refundTimingType: 'AL_REGULARIZAR' | 'AL_COMERCIALIZAR_PROPIEDAD';
  cartaDesistimientoSigned?: boolean;
  minutaRestitucionUrl?: string;
  notarizedRestitucionStatus: 'PENDIENTE' | 'NOTARIZADO';
  accountingVoucherUrl?: string;
  renegotiationNotes?: string;
  
  // Case 3 specific (Unilateral mora)
  unpaidInstallmentsCount: number;
  unpaidTotalAmount: number;
  warningNoticeSent: boolean;
  warningNoticeDate?: string;
}

export interface FichaClientCase {
  id: string;
  code: string; // e.g. "FCH-2026-089"
  createdAt: string;
  currentStep: WorkflowStep;
  customer: CustomerData;
  quotation: QuotationData;
  historicalQuotations?: QuotationData[];
  documents: DocumentItem[];
  equifax: EquifaxEvaluation;
  design: DesignMilestone;
  legal: LegalMilestone;
  works: WorksMilestone;
  acabados: AcabadosSelection;
  debito: DebitoAutomaticoConfig;
  desistimiento: DesistimientoData;
  notes: {
    id: string;
    author: string;
    role: UserRole;
    text: string;
    createdAt: string;
  }[];
}

export interface AppNotification {
  id: string;
  targetRole: UserRole;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
  caseId: string;
  type: 'info' | 'warning' | 'success' | 'urgent';
}

export interface GlobalFinanceSettings {
  minEquifaxScore: number;
  case1RefundPercentage: number; // 100%
  case1RefundSlaDays: number; // 30 days
  case2PenaltyBefore90dNoConstruction: number; // 5%
  case2PenaltyAfter90dNoConstruction: number; // 10%
  case2PenaltyDuringConstruction: number; // 20%
  case2PenaltyFinishedConstruction: number; // 25%
  case3OverdueInstallmentsThreshold: number; // 3
  acabadosSelectionMonthsPrior: number; // 18
  acabadosPaymentMonthsPrior: number; // 12
  notaryBaseRateUSD: number; // 80 USD
}
