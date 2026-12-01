import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  FichaClientCase, 
  UserRole, 
  WorkflowStep, 
  GlobalFinanceSettings, 
  AppNotification,
  DocumentItem,
  EquifaxEvaluation,
  AcabadosSelection,
  DesistimientoData,
  CustomerData
} from '../types';
import { INITIAL_CASES, DEFAULT_FINANCE_SETTINGS, INITIAL_NOTIFICATIONS } from '../data/mockData';

interface AppContextType {
  cases: FichaClientCase[];
  activeCaseId: string;
  activeCase: FichaClientCase;
  currentRole: UserRole;
  financeSettings: GlobalFinanceSettings;
  notifications: AppNotification[];
  unreadNotifsCount: number;
  
  // Navigation & roles
  setActiveCaseId: (id: string) => void;
  setCurrentRole: (role: UserRole) => void;
  markNotificationRead: (id: string) => void;
  
  // Workflow actions
  updateCaseStep: (caseId: string, newStep: WorkflowStep) => void;
  updateCustomerData: (caseId: string, partial: Partial<CustomerData>) => void;
  markQuotationAsReserved: (caseId: string, quotationNumber?: string, reservationAmount?: number, paymentMethod?: string, bank?: string) => void;
  updateDocumentStatus: (caseId: string, docId: string, status: DocumentItem['status'], signed?: boolean) => void;
  uploadCustomDocument: (caseId: string, doc: Omit<DocumentItem, 'id'>) => void;
  
  // Specific feature triggers
  runEquifaxEvaluation: (caseId: string) => void;
  scheduleCreditMeeting: (caseId: string, dateStr: string) => void;
  signCartaCompromiso: (caseId: string) => void;
  
  uploadPlanos00: (caseId: string, architectName: string) => void;
  approveFideicomiso: (caseId: string) => void;
  approveLegalMinuta: (caseId: string, observations?: string) => void;
  registerNotarizedPromise: (caseId: string, deliveryDate: string, notaryFee: number) => void;
  
  // Works milestones
  approveFirstPreCalific: (caseId: string, approved: boolean, notes: string) => void;
  uploadConstructionPlans: (caseId: string) => void;
  markLicitacionReady: (caseId: string) => void;
  approveSecondPreCalific: (caseId: string, approved: boolean) => void;
  approveFinancieroConstruccion: (caseId: string, approved: boolean) => void;
  
  // Acabados
  saveAcabadosSelection: (caseId: string, data: Partial<AcabadosSelection>) => void;
  signActaAcabados: (caseId: string) => void;
  
  // Débito
  activateDebitoAutomatico: (caseId: string, bank: string, accType: 'Ahorros' | 'Corriente', accNum: string) => void;
  
  // Desistimiento
  initiateDesistimiento: (caseId: string, caseType: 'CASO_1' | 'CASO_2' | 'CASO_3', reason: string) => void;
  updateDesistimientoData: (caseId: string, data: Partial<DesistimientoData>) => void;
  finalizeDesistimientoRefund: (caseId: string) => void;
  sendUnilateralDefaultWarning: (caseId: string) => void;
  
  // Settings & General
  updateFinanceSettings: (settings: Partial<GlobalFinanceSettings>) => void;
  addCaseNote: (caseId: string, text: string) => void;
  createNewCase: (newCase: FichaClientCase) => void;
  resetToDefaultData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY_CASES = 'costasol_ficha_cases_v2';
const STORAGE_KEY_SETTINGS = 'costasol_ficha_settings_v2';
const STORAGE_KEY_NOTIFS = 'costasol_ficha_notifs_v2';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cases, setCases] = useState<FichaClientCase[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_CASES);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved cases', e);
      }
    }
    return INITIAL_CASES;
  });

  const [activeCaseId, setActiveCaseId] = useState<string>(cases[0]?.id || 'case-001');
  const [currentRole, setCurrentRole] = useState<UserRole>('comercial');
  
  const [financeSettings, setFinanceSettings] = useState<GlobalFinanceSettings>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_SETTINGS);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse settings', e);
      }
    }
    return DEFAULT_FINANCE_SETTINGS;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_NOTIFS);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse notifs', e);
      }
    }
    return INITIAL_NOTIFICATIONS;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_CASES, JSON.stringify(cases));
  }, [cases]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(financeSettings));
  }, [financeSettings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_NOTIFS, JSON.stringify(notifications));
  }, [notifications]);

  const activeCase = cases.find(c => c.id === activeCaseId) || cases[0];
  const unreadNotifsCount = notifications.filter(n => !n.read && (n.targetRole === currentRole || currentRole === 'financiero')).length;

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const addNotification = (notif: Omit<AppNotification, 'id' | 'createdAt' | 'read'>) => {
    const newN: AppNotification = {
      ...notif,
      id: 'notif-' + Date.now(),
      createdAt: 'Ahora',
      read: false,
    };
    setNotifications(prev => [newN, ...prev]);
  };

  const updateCase = (caseId: string, updater: (c: FichaClientCase) => FichaClientCase) => {
    setCases(prev => prev.map(c => c.id === caseId ? updater(c) : c));
  };

  const updateCaseStep = (caseId: string, newStep: WorkflowStep) => {
    updateCase(caseId, c => ({ ...c, currentStep: newStep }));
  };

  const updateCustomerData = (caseId: string, partial: Partial<CustomerData>) => {
    updateCase(caseId, c => ({
      ...c,
      customer: {
        ...c.customer,
        ...partial,
      },
    }));
  };

  const markQuotationAsReserved = (
    caseId: string, 
    quotationNumber?: string, 
    reservationAmount?: number, 
    paymentMethod: string = 'Transferencia', 
    bank: string = 'Banco Pichincha'
  ) => {
    updateCase(caseId, c => {
      const qNum = quotationNumber || c.quotation.proformaNumber;
      const resVal = reservationAmount || c.quotation.reservationAmount || 3000;
      const todayStr = new Date().toISOString().slice(0, 10);

      // Update primary quotation status and historical snapshot if matching
      const updatedQuotation = {
        ...c.quotation,
        status: 'RESERVADA' as const,
        reservationAmount: resVal,
        reservationDate: todayStr,
        reservationPaymentMethod: paymentMethod as any,
        reservationBank: bank,
        reservationRef: 'TRF-' + Math.floor(Math.random() * 899999 + 100000),
      };

      const updatedHistory = (c.historicalQuotations || []).map(hq => {
        if (hq.proformaNumber === qNum) {
          return {
            ...hq,
            status: 'RESERVADA' as const,
            reservationAmount: resVal,
            reservationDate: todayStr,
          };
        }
        return hq;
      });

      // Notify and add note
      addNotification({
        targetRole: 'comercial',
        caseId: c.id,
        title: '🎉 Cotización Marcada como RESERVA',
        message: `El cliente ${c.customer.fullName} ha reservado formalmente la cotización N° ${qNum} con abono de $${resVal.toLocaleString()}. ¡Se ha habilitado la Ficha del Cliente y el módulo de carga documental (Full Kit 1 y 2)!`,
        type: 'success',
      });

      addNotification({
        targetRole: 'diseno',
        caseId: c.id,
        title: '📐 Planos 00 Activados por Reserva',
        message: `Cotización N° ${qNum} reservada para ${c.customer.fullName}. El equipo de diseño debe elaborar los Planos 00 considerando complementos de proforma.`,
        type: 'info',
      });

      return {
        ...c,
        currentStep: 'RESERVA_PAGADA',
        quotation: updatedQuotation,
        historicalQuotations: updatedHistory,
        notes: [
          {
            id: 'note-' + Date.now(),
            author: 'Ejecutivo Comercial',
            role: 'comercial',
            text: `Cliente confirmó decisión de compra y canceló valor de reserva de $${resVal.toLocaleString()} (${paymentMethod} - ${bank}). Se activó la carga de documentación Full Kit 1 y 2 y se envió correo al cliente.`,
            createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
          },
          ...c.notes,
        ],
      };
    });
  };

  const updateDocumentStatus = (caseId: string, docId: string, status: DocumentItem['status'], signed?: boolean) => {
    updateCase(caseId, c => {
      const updatedDocs = c.documents.map(d => {
        if (d.id === docId) {
          return {
            ...d,
            status,
            uploadedAt: status === 'CARGADO' || status === 'APROBADO' ? new Date().toISOString().slice(0, 16).replace('T', ' ') : d.uploadedAt,
            signedElectronically: signed !== undefined ? signed : d.signedElectronically,
          };
        }
        return d;
      });

      // Auto-check if all kit 1 or kit 2 completed
      const kit1Docs = updatedDocs.filter(d => d.kit === 1);
      const allKit1Done = kit1Docs.every(d => d.status === 'CARGADO' || d.status === 'APROBADO');
      
      const relevantKit2 = updatedDocs.filter(d => d.kit === 2 && d.requiredFor.includes(c.customer.employmentType));
      const allKit2Done = relevantKit2.every(d => d.status === 'CARGADO' || d.status === 'APROBADO');

      let nextStep = c.currentStep;
      if (allKit1Done && allKit2Done && c.currentStep === 'DOCS_FULL_KIT_2') {
        nextStep = 'REVISION_FIDEICOMISO';
        addNotification({
          targetRole: 'fideicomiso',
          caseId: c.id,
          title: '🏦 Documentación Full Kit Completa',
          message: `El cliente ${c.customer.fullName} ha completado la carga de Full Kit 1 y 2. Listo para validación de Fideicomiso.`,
          type: 'info',
        });
      }

      return {
        ...c,
        documents: updatedDocs,
        currentStep: nextStep,
      };
    });
  };

  const uploadCustomDocument = (caseId: string, doc: Omit<DocumentItem, 'id'>) => {
    updateCase(caseId, c => ({
      ...c,
      documents: [...c.documents, { ...doc, id: 'doc-custom-' + Date.now() }],
    }));
  };

  const runEquifaxEvaluation = (caseId: string) => {
    updateCase(caseId, c => {
      // Simulate realistic Equifax credit score evaluation
      const generatedScore = Math.floor(Math.random() * (850 - 520) + 520);
      const requiresMeeting = generatedScore < financeSettings.minEquifaxScore;
      const cat = generatedScore >= 750 ? 'EXCELENTE' : generatedScore >= 680 ? 'BUENO' : generatedScore >= 600 ? 'REGULAR' : 'RIESGOSO';
      
      const newEquifax: EquifaxEvaluation = {
        status: 'CONSULTADO',
        score: generatedScore,
        category: cat,
        evaluationDate: new Date().toISOString().slice(0, 10),
        debtDirectTotal: Math.floor(Math.random() * 25000 + 5000),
        debtIndirectTotal: Math.floor(Math.random() * 5000),
        lateDaysMax: requiresMeeting ? 45 : 0,
        requiresCreditMeeting: requiresMeeting,
        recommendationNotes: requiresMeeting 
          ? `Score ${generatedScore} inferior al umbral de ${financeSettings.minEquifaxScore} puntos. Requiere reunión de coordinación con Crédito y Cobranza para definir Carta Compromiso.`
          : `Score ${generatedScore} favorable. Sin alertas moratorias en el sistema financiero ecuatoriano.`,
      };

      if (requiresMeeting) {
        addNotification({
          targetRole: 'credito',
          caseId: c.id,
          title: '⚠️ Equifax Bajo Umbral (<600)',
          message: `El cliente ${c.customer.fullName} obtuvo score ${generatedScore}. Comercial debe coordinar cita con Crédito y Cobranza.`,
          type: 'warning',
        });
      }

      return {
        ...c,
        equifax: newEquifax,
      };
    });
  };

  const scheduleCreditMeeting = (caseId: string, dateStr: string) => {
    updateCase(caseId, c => ({
      ...c,
      equifax: {
        ...c.equifax,
        meetingScheduledDate: dateStr,
        meetingCompleted: false,
      },
    }));
    addNotification({
      targetRole: 'comercial',
      caseId,
      title: '📅 Reunión de Crédito Agendada',
      message: `Cita confirmada para el ${dateStr} con Analista de Crédito y Cobranza.`,
      type: 'info',
    });
  };

  const signCartaCompromiso = (caseId: string) => {
    updateCase(caseId, c => ({
      ...c,
      equifax: {
        ...c.equifax,
        meetingCompleted: true,
        cartaCompromisoSigned: true,
        cartaCompromisoUrl: '/docs/carta_compromiso_credito.pdf',
      },
    }));
  };

  const uploadPlanos00 = (caseId: string, architectName: string) => {
    updateCase(caseId, c => {
      const updated = {
        ...c,
        design: {
          ...c.design,
          planos00Status: 'CARGADO' as const,
          planos00Date: new Date().toISOString().slice(0, 10),
          architectName: architectName || 'Arq. Jefe de Diseño',
          planos00Url: '/blueprints/plano_00_aprobado.pdf',
        },
      };

      addNotification({
        targetRole: 'legal',
        caseId: c.id,
        title: '📐 Planos 00 Cargados por Diseño',
        message: `Planos 00 incorporados con complementos y adicionales para ${c.customer.fullName}.`,
        type: 'info',
      });

      return updated;
    });
  };

  const approveFideicomiso = (caseId: string) => {
    updateCase(caseId, c => {
      const nextStep: WorkflowStep = c.design.planos00Status === 'CARGADO' || c.design.planos00Status === 'APROBADO' 
        ? 'MINUTAS_ELABORADAS' 
        : 'REVISION_FIDEICOMISO';

      addNotification({
        targetRole: 'legal',
        caseId: c.id,
        title: '🏦 Fideicomiso Aprobó Documentos',
        message: `Fideicomiso Mercantil dio visto bueno para ${c.customer.fullName}. Generando minutas estándar.`,
        type: 'success',
      });

      return {
        ...c,
        currentStep: nextStep,
        legal: {
          ...c.legal,
          minutaPromesaGenerated: true,
          minutaAdhesionGenerated: true,
          legalReviewStatus: 'PENDIENTE',
        },
      };
    });
  };

  const approveLegalMinuta = (caseId: string, observations?: string) => {
    updateCase(caseId, c => {
      addNotification({
        targetRole: 'comercial',
        caseId: c.id,
        title: '⚖️ Legal Aprobó Minutas - Coordinar Firma',
        message: `Equipo Legal aprobó minutas para ${c.customer.fullName}. Proceder a contactar al cliente para firmar en Notaría.`,
        type: 'success',
      });

      return {
        ...c,
        currentStep: 'FIRMA_CLIENTE_COORDINADA',
        legal: {
          ...c.legal,
          legalReviewStatus: 'APROBADO_OK',
          legalObservations: observations || 'Minutas verificadas conforme a la Ley Notarial y facultades fiduciarias.',
        },
      };
    });
  };

  // Automated date calculations for post-promesa timeline
  const registerNotarizedPromise = (caseId: string, deliveryDate: string, notaryFee: number) => {
    updateCase(caseId, c => {
      const delivery = new Date(deliveryDate);
      
      // Fecha Meta = Entrega - 45 días
      const meta = new Date(delivery);
      meta.setDate(meta.getDate() - 45);

      // Fecha 1era Pre-Calificación = Meta - 15 meses (o -11 meses si Terreno)
      const monthsToSubtract = c.quotation.propertyType === 'Terreno' ? 11 : 15;
      const precalif1 = new Date(meta);
      precalif1.setMonth(precalif1.getMonth() - monthsToSubtract);

      // Fecha Validación de Crédito = Meta - 6 meses
      const valCredito = new Date(meta);
      valCredito.setMonth(valCredito.getMonth() - 6);

      // Check if Fecha Meta is in less than 12 months from now
      const today = new Date();
      const diffMonths = (meta.getFullYear() - today.getFullYear()) * 12 + (meta.getMonth() - today.getMonth());
      const isFofisAlert = diffMonths < 12;

      const dateToIso = (d: Date) => d.toISOString().slice(0, 10);

      if (isFofisAlert) {
        addNotification({
          targetRole: 'credito',
          caseId: c.id,
          title: '🚨 ALERTA FOFIS MANUAL (<12 MESES)',
          message: `La Fecha Meta del cliente ${c.customer.fullName} está a menos de 12 meses (${dateToIso(meta)}). Analista de Crédito y Cobranza debe activar FOFIS manualmente tan pronto como sea posible.`,
          type: 'urgent',
        });
      }

      addNotification({
        targetRole: 'credito',
        caseId: c.id,
        title: '📑 Promesa Notarizada Registrada',
        message: `Promesa de compraventa de ${c.customer.fullName} protocolizada. Caso programado en bandeja de 1era Pre-calificación para ${dateToIso(precalif1)}.`,
        type: 'info',
      });

      return {
        ...c,
        currentStep: 'PROMESA_NOTARIZADA',
        legal: {
          ...c.legal,
          notarizedDeedStatus: 'NOTARIZADO',
          notaryFeeCalculated: notaryFee,
          notaryFeePaid: true,
          originalDocsDeliveredToTrust: true,
          registeredDeliveryDate: deliveryDate,
        },
        works: {
          ...c.works,
          fechaEstimadaEntrega: deliveryDate,
          fechaMetaBien: dateToIso(meta),
          fechaPrimeraPreCalificacion: dateToIso(precalif1),
          fechaValidacionCredito: dateToIso(valCredito),
          isFofisAlertTriggered: isFofisAlert,
          primeraPreCalificacionStatus: 'PENDIENTE',
        },
      };
    });
  };

  const approveFirstPreCalific = (caseId: string, approved: boolean, notes: string) => {
    updateCase(caseId, c => {
      const todayStr = new Date().toISOString().slice(0, 10);
      if (approved) {
        const nextStep: WorkflowStep = c.quotation.propertyType === 'Terreno' 
          ? 'VALIDACION_CREDITO_FINAL' 
          : 'PLANOS_CONSTRUCCION';

        if (c.quotation.propertyType !== 'Terreno') {
          addNotification({
            targetRole: 'diseno',
            caseId: c.id,
            title: '🏗️ 1era Pre-Calificación Aprobada -> Planos para Construcción',
            message: `Cliente ${c.customer.fullName} aprobó 1era pre-calificación Equifax. Jefe de Diseño debe elaborar planos de construcción (plazo máx: 3 meses).`,
            type: 'info',
          });
        }

        return {
          ...c,
          currentStep: nextStep,
          works: {
            ...c.works,
            primeraPreCalificacionStatus: 'APROBADA',
            primeraPreCalificacionDate: todayStr,
            primeraCartaRecomendacionUrl: '/docs/carta_recomendacion_equifax_1.docx',
          },
        };
      } else {
        addNotification({
          targetRole: 'credito',
          caseId: c.id,
          title: '⚠️ 1era Pre-Calificación Rechazada -> Bandeja de Seguimiento',
          message: `Cliente ${c.customer.fullName} asignado a Seguimiento de 1era Pre-Calificación rechazada para mejora crediticia.`,
          type: 'warning',
        });

        return {
          ...c,
          works: {
            ...c.works,
            primeraPreCalificacionStatus: 'RECHAZADA',
            primeraPreCalificacionDate: todayStr,
            primeraCartaRecomendacionUrl: '/docs/carta_recomendacion_equifax_1_observaciones.docx',
          },
        };
      }
    });
  };

  const uploadConstructionPlans = (caseId: string) => {
    updateCase(caseId, c => {
      addNotification({
        targetRole: 'diseno',
        caseId: c.id,
        title: '📋 Licitación Lista para Contratar',
        message: `Planos de construcción adjuntos con correo de Presupuestos para ${c.customer.fullName}. Asignado a Gerente de Proyectos.`,
        type: 'info',
      });

      return {
        ...c,
        currentStep: 'LICITACION_CONTRATAR',
        design: {
          ...c.design,
          planosConstruccionStatus: 'CARGADO',
          planosConstruccionDate: new Date().toISOString().slice(0, 10),
          planosConstruccionUrl: '/blueprints/planos_construccion_final.pdf',
        },
      };
    });
  };

  const markLicitacionReady = (caseId: string) => {
    updateCase(caseId, c => {
      addNotification({
        targetRole: 'credito',
        caseId: c.id,
        title: '💳 2da Pre-Calificación al Cliente Requerida',
        message: `Gerente de Proyectos marcó 'Listo para contratar' para ${c.customer.fullName}. Analista de Crédito debe ejecutar 2da Pre-calificación Equifax.`,
        type: 'info',
      });

      return {
        ...c,
        currentStep: 'SEGUNDA_PRECALIF_CREDITO',
        design: {
          ...c.design,
          licitacionStatus: 'LISTA_PARA_CONTRATAR',
          licitacionDate: new Date().toISOString().slice(0, 10),
        },
      };
    });
  };

  const approveSecondPreCalific = (caseId: string, approved: boolean) => {
    updateCase(caseId, c => {
      const todayStr = new Date().toISOString().slice(0, 10);
      if (approved) {
        addNotification({
          targetRole: 'financiero',
          caseId: c.id,
          title: '💰 Aprobación Financiera para Inicio de Construcción',
          message: `2da Pre-calificación APROBADA para ${c.customer.fullName}. Gerente Financiero Administrativo tiene plazo máximo de 15 días para confirmar inicio.`,
          type: 'urgent',
        });

        return {
          ...c,
          currentStep: 'APROBACION_FINANCIERA_CONSTRUCCION',
          works: {
            ...c.works,
            segundaPreCalificacionStatus: 'APROBADA',
            segundaPreCalificacionDate: todayStr,
            segundaCartaRecomendacionUrl: '/docs/carta_recomendacion_equifax_2.docx',
          },
        };
      } else {
        addNotification({
          targetRole: 'credito',
          caseId: c.id,
          title: '⚠️ 2da Pre-Calificación Rechazada',
          message: `Cliente ${c.customer.fullName} en bandeja de Seguimiento de 2da Pre-calificación rechazada.`,
          type: 'warning',
        });

        return {
          ...c,
          works: {
            ...c.works,
            segundaPreCalificacionStatus: 'RECHAZADA',
            segundaPreCalificacionDate: todayStr,
          },
        };
      }
    });
  };

  const approveFinancieroConstruccion = (caseId: string, approved: boolean) => {
    updateCase(caseId, c => {
      const todayStr = new Date().toISOString().slice(0, 10);
      if (approved) {
        addNotification({
          targetRole: 'diseno',
          caseId: c.id,
          title: '🏗️ ¡Confirmado Inicio de Construcción!',
          message: `Gerente Financiero confirmó contratación e inicio de obra para ${c.customer.fullName}. Notificado a Jefe de Diseño, Presupuestos y Proyectos.`,
          type: 'success',
        });

        return {
          ...c,
          currentStep: 'ELECCION_ACABADOS',
          works: {
            ...c.works,
            gerenteFinancieroAprobacion: 'SI',
            gerenteFinancieroDate: todayStr,
            validacionCreditoStatus: 'EN_PROCESO',
          },
        };
      } else {
        return {
          ...c,
          works: {
            ...c.works,
            gerenteFinancieroAprobacion: 'NO',
            gerenteFinancieroDate: todayStr,
          },
        };
      }
    });
  };

  const saveAcabadosSelection = (caseId: string, data: Partial<AcabadosSelection>) => {
    updateCase(caseId, c => ({
      ...c,
      acabados: {
        ...c.acabados,
        ...data,
      },
    }));
  };

  const signActaAcabados = (caseId: string) => {
    updateCase(caseId, c => {
      addNotification({
        targetRole: 'financiero',
        caseId: c.id,
        title: '🎨 Acta de Acabados Firmada',
        message: `Acta firmada para ${c.customer.fullName} por $${c.acabados.totalAddonsInvestment}. Asistente administrativo registrará en estado de cuenta.`,
        type: 'success',
      });

      return {
        ...c,
        acabados: {
          ...c.acabados,
          status: 'CONFIRMADO_FIRMADO',
          actaFirmadaUrl: '/docs/acta_eleccion_acabados.pdf',
          registeredInAccountingStatement: true,
        },
      };
    });
  };

  const activateDebitoAutomatico = (caseId: string, bank: string, accType: 'Ahorros' | 'Corriente', accNum: string) => {
    updateCase(caseId, c => ({
      ...c,
      debito: {
        status: 'FIRMADO_ACTIVO',
        bankName: bank,
        accountType: accType,
        accountNumber: accNum,
        fideicomisoAccount: `${c.quotation.stage} - Banco Internacional`,
        signedDate: new Date().toISOString().slice(0, 10),
        formDocumentUrl: `/docs/autorizacion_debito_${c.quotation.stage.toLowerCase()}.pdf`,
      },
    }));
  };

  const initiateDesistimiento = (caseId: string, caseType: 'CASO_1' | 'CASO_2' | 'CASO_3', reason: string) => {
    updateCase(caseId, c => {
      let step: WorkflowStep = 'DESISTIMIENTO_CASO_1';
      if (caseType === 'CASO_2') step = 'DESISTIMIENTO_CASO_2';
      if (caseType === 'CASO_3') step = 'DESISTIMIENTO_CASO_3';

      addNotification({
        targetRole: 'financiero',
        caseId: c.id,
        title: `🚨 Solicitud de Desistimiento (${caseType})`,
        message: `Cliente ${c.customer.fullName} (${c.quotation.unitCode}) en trámite de desistimiento. Motivo: ${reason}`,
        type: 'urgent',
      });

      return {
        ...c,
        currentStep: step,
        desistimiento: {
          ...c.desistimiento,
          caseType,
          reason,
          requestDate: new Date().toISOString().slice(0, 10),
          status: 'SIMULACION_RENEGOCIACION',
        },
      };
    });
  };

  const updateDesistimientoData = (caseId: string, data: Partial<DesistimientoData>) => {
    updateCase(caseId, c => ({
      ...c,
      desistimiento: {
        ...c.desistimiento,
        ...data,
      },
    }));
  };

  const finalizeDesistimientoRefund = (caseId: string) => {
    updateCase(caseId, c => {
      addNotification({
        targetRole: 'comercial',
        caseId: c.id,
        title: '✅ Devolución de Desistimiento Procesada',
        message: `Financiero registró el pago de devolución para ${c.customer.fullName}. Ubicación liberada para la venta.`,
        type: 'success',
      });

      return {
        ...c,
        desistimiento: {
          ...c.desistimiento,
          status: 'TERMINADO_PAGADO',
          inventoryLotReleased: true,
          clientExitNotificationSent: true,
          refundPaymentProofUrl: '/finance/comprobante_devolucion_transferencia.pdf',
        },
      };
    });
  };

  const sendUnilateralDefaultWarning = (caseId: string) => {
    updateCase(caseId, c => {
      addNotification({
        targetRole: 'comercial',
        caseId: c.id,
        title: '📢 Comunicado Terminación Unilateral Enviado',
        message: `Comunicado oficial despachado al cliente ${c.customer.fullName} por mora reiterada en cuotas de entrada.`,
        type: 'warning',
      });

      return {
        ...c,
        desistimiento: {
          ...c.desistimiento,
          warningNoticeSent: true,
          warningNoticeDate: new Date().toISOString().slice(0, 10),
        },
      };
    });
  };

  const updateFinanceSettings = (settings: Partial<GlobalFinanceSettings>) => {
    setFinanceSettings(prev => ({ ...prev, ...settings }));
  };

  const addCaseNote = (caseId: string, text: string) => {
    updateCase(caseId, c => ({
      ...c,
      notes: [
        {
          id: 'note-' + Date.now(),
          author: currentRole === 'comercial' ? 'Ejecutivo Comercial' : currentRole === 'credito' ? 'Analista Crédito' : currentRole === 'legal' ? 'Equipo Legal' : currentRole.toUpperCase(),
          role: currentRole,
          text,
          createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
        },
        ...c.notes,
      ],
    }));
  };

  const createNewCase = (newCase: FichaClientCase) => {
    setCases(prev => [newCase, ...prev]);
    setActiveCaseId(newCase.id);
  };

  const resetToDefaultData = () => {
    localStorage.removeItem(STORAGE_KEY_CASES);
    localStorage.removeItem(STORAGE_KEY_SETTINGS);
    localStorage.removeItem(STORAGE_KEY_NOTIFS);
    setCases(INITIAL_CASES);
    setFinanceSettings(DEFAULT_FINANCE_SETTINGS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setActiveCaseId(INITIAL_CASES[0].id);
  };

  return (
    <AppContext.Provider
      value={{
        cases,
        activeCaseId,
        activeCase,
        currentRole,
        financeSettings,
        notifications,
        unreadNotifsCount,
        setActiveCaseId,
        setCurrentRole,
        markNotificationRead,
        updateCaseStep,
        updateCustomerData,
        markQuotationAsReserved,
        updateDocumentStatus,
        uploadCustomDocument,
        runEquifaxEvaluation,
        scheduleCreditMeeting,
        signCartaCompromiso,
        uploadPlanos00,
        approveFideicomiso,
        approveLegalMinuta,
        registerNotarizedPromise,
        approveFirstPreCalific,
        uploadConstructionPlans,
        markLicitacionReady,
        approveSecondPreCalific,
        approveFinancieroConstruccion,
        saveAcabadosSelection,
        signActaAcabados,
        activateDebitoAutomatico,
        initiateDesistimiento,
        updateDesistimientoData,
        finalizeDesistimientoRefund,
        sendUnilateralDefaultWarning,
        updateFinanceSettings,
        addCaseNote,
        createNewCase,
        resetToDefaultData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
