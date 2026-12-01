import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AcabadosSelection } from '../../types';
import { 
  Palette, 
  CheckCircle2, 
  DollarSign, 
  Calendar, 
  FileText, 
  PenTool, 
  Sparkles, 
  Layers, 
  Check, 
  Image as ImageIcon 
} from 'lucide-react';

interface AcabadosTabProps {
  onOpenDigitalForm: (formType: any) => void;
}

export const AcabadosTab: React.FC<AcabadosTabProps> = ({ onOpenDigitalForm }) => {
  const { activeCase, currentRole, saveAcabadosSelection, signActaAcabados } = useApp();
  const { customer, quotation, works, acabados } = activeCase;

  const [selectedPkg, setSelectedPkg] = useState<AcabadosSelection['selectedPackage']>(acabados.selectedPackage);
  const [cabinetColor, setCabinetColor] = useState<AcabadosSelection['cabinetColor']>(acabados.cabinetColor);
  const [countertop, setCountertop] = useState<AcabadosSelection['countertopMaterial']>(acabados.countertopMaterial);
  const [floorTile, setFloorTile] = useState<AcabadosSelection['floorTile']>(acabados.floorTile);

  const [addonsList, setAddonsList] = useState(acabados.additionalAddons.length > 0 ? acabados.additionalAddons : [
    { id: 'add-1', name: 'Luz Indirecta bajo anaquel (incluye tira LED continua)', price: 90.00, selected: true },
    { id: 'add-2', name: 'Módulo de cajones al lado de la nevera con rieles cierre suave', price: 160.00, selected: true },
    { id: 'add-3', name: 'Grifería monomando extraíble negro mate FV cocina', price: 120.00, selected: false },
    { id: 'add-4', name: 'Espejo biselado retroiluminado LED touch para baño máster', price: 140.00, selected: false },
  ]);

  const toggleAddon = (id: string) => {
    setAddonsList(prev => prev.map(a => a.id === id ? { ...a, selected: !a.selected } : a));
  };

  const totalAddons = addonsList.filter(a => a.selected).reduce((sum, a) => sum + a.price, 0);

  const handleSave = () => {
    saveAcabadosSelection(activeCase.id, {
      selectedPackage: selectedPkg,
      cabinetColor,
      countertopMaterial: countertop,
      floorTile,
      additionalAddons: addonsList,
      totalAddonsInvestment: totalAddons,
      status: 'EN_PROCESO',
    });
    alert('Selección de acabados guardada satisfactoriamente.');
  };

  // Mock visual photo renders for CostaSol finishes
  const visualGallery = [
    {
      title: 'Cocina Integral - Tonalidad Grafito Oscuro & Mesón Krion Blanco',
      category: 'Cocina',
      img: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=700&q=80',
    },
    {
      title: 'Pisos Porcelanato 60x60 Satinado & Zócalos Embutidos',
      category: 'Sala-Comedor',
      img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80',
    },
    {
      title: 'Baño Máster - Mueble Flotante & Piezas Sanitarias FV Briggs',
      category: 'Baños',
      img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=700&q=80',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-600 to-rose-800 text-white flex items-center justify-center shadow-md">
              <Palette className="w-6 h-6 text-pink-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900">
                  Módulo de Elección de Acabados (SAC CostaSol)
                </h3>
                <span className="text-[11px] bg-pink-100 text-pink-800 font-bold px-2.5 py-0.5 rounded-full">
                  18 Meses Previos a Entrega
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Liderado por el Asesor de Servicio de Atención al Cliente (SAC) para personalización de cocina, baños y pisos.
              </p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Estado Acta</span>
            <span className={`text-xs font-bold px-3 py-1 rounded-full inline-block mt-0.5 ${
              acabados.status === 'CONFIRMADO_FIRMADO'
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                : 'bg-amber-100 text-amber-800 border border-amber-300'
            }`}>
              {acabados.status}
            </span>
          </div>
        </div>

        {/* Commitment date badge */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-slate-500 block text-[11px]">Entrega Estimada del Bien:</span>
            <strong className="text-slate-900 block mt-0.5">{works.fechaEstimadaEntrega || '2028-07-23'}</strong>
          </div>
          <div className="p-3 bg-pink-50/70 rounded-lg border border-pink-200">
            <span className="text-pink-700 block text-[11px] font-semibold">Ventana de Elección (18 meses):</span>
            <strong className="text-pink-950 block mt-0.5">Activa en este período</strong>
          </div>
          <div className="p-3 bg-amber-50/70 rounded-lg border border-amber-200">
            <span className="text-amber-700 block text-[11px] font-semibold">Fecha Límite Pago Adicionales (12 meses):</span>
            <strong className="text-amber-950 block mt-0.5">{acabados.paymentDueDate || '2027-07-23'}</strong>
          </div>
        </div>
      </div>

      {/* Visual Finishes Selector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Choices */}
        <div className="lg:col-span-2 space-y-6">
          {/* Packages */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
            <h4 className="font-bold text-slate-900 text-sm">1. Paquete de Acabados</h4>
            <div className="grid grid-cols-3 gap-3">
              {(['Standard', 'Luxury Elegance', 'Modern Minimalist'] as const).map((pkg) => (
                <button
                  key={pkg}
                  onClick={() => setSelectedPkg(pkg)}
                  className={`p-3 rounded-lg border text-xs font-semibold text-left transition ${
                    selectedPkg === pkg
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-2 ring-emerald-200'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span>{pkg}</span>
                    {selectedPkg === pkg && <Check className="w-3.5 h-3.5 text-emerald-700" />}
                  </div>
                  <span className="text-[10px] text-slate-400 block font-normal">
                    {pkg === 'Standard' ? 'Incluido en Proforma' : pkg === 'Luxury Elegance' ? 'Cuarzo Krion + LED' : 'Muebles suspendidos'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Color Palettes & Textures */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
            <h4 className="font-bold text-slate-900 text-sm">2. Tonalidades & Materiales</h4>

            {/* Cabinets */}
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-2">Tonalidad Anaqueles de Cocina:</label>
              <div className="grid grid-cols-3 gap-3 text-xs">
                {(['Blanco Nevado', 'Madera Roble Claro', 'Gris Grafito Oscuro'] as const).map((col) => (
                  <button
                    key={col}
                    onClick={() => setCabinetColor(col)}
                    className={`p-2.5 rounded-lg border flex items-center gap-2 transition ${
                      cabinetColor === col ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-full border ${
                      col === 'Blanco Nevado' ? 'bg-white border-slate-300' : col === 'Madera Roble Claro' ? 'bg-amber-700' : 'bg-slate-800'
                    }`}></span>
                    <span className="truncate">{col}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Countertops */}
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-2">Material de Mesón de Cocina:</label>
              <div className="grid grid-cols-3 gap-3 text-xs">
                {(['Granito Negro San Gabriel', 'Cuarzo Krion Blanco', 'Mármol Travertino'] as const).map((mat) => (
                  <button
                    key={mat}
                    onClick={() => setCountertop(mat)}
                    className={`p-2.5 rounded-lg border transition text-left ${
                      countertop === mat ? 'bg-emerald-800 text-white border-emerald-800' : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    <span className="block font-medium truncate">{mat}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Floors */}
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-2">Pisos Interiores:</label>
              <div className="grid grid-cols-3 gap-3 text-xs">
                {(['Porcelanato 60x60 Gris Satinado', 'Porcelanato Beige Brillante', 'Madera Cerámica Antideslizante'] as const).map((tile) => (
                  <button
                    key={tile}
                    onClick={() => setFloorTile(tile)}
                    className={`p-2.5 rounded-lg border transition text-left ${
                      floorTile === tile ? 'bg-teal-800 text-white border-teal-800' : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    <span className="block font-medium truncate">{tile}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Add-ons list with prices configured by finance */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
            <h4 className="font-bold text-slate-900 text-sm">3. Complementos Extras Opcionales</h4>
            <div className="space-y-2">
              {addonsList.map((addon) => (
                <div
                  key={addon.id}
                  onClick={() => toggleAddon(addon.id)}
                  className={`p-3 rounded-lg border flex items-center justify-between cursor-pointer transition text-xs ${
                    addon.selected ? 'bg-emerald-50/70 border-emerald-300' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={addon.selected}
                      onChange={() => {}}
                      className="rounded text-emerald-800"
                    />
                    <span className="font-semibold text-slate-800">{addon.name}</span>
                  </div>
                  <span className="font-bold text-emerald-900 whitespace-nowrap">
                    +${addon.price.toFixed(2)} USD
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t flex justify-end">
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg shadow-xs transition"
              >
                Guardar Selección
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Preview & Acta Generation */}
        <div className="space-y-6">
          {/* Reference Photos */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
              <ImageIcon className="w-4 h-4 text-emerald-800" />
              Renders Referenciales de Acabados
            </h4>
            <div className="space-y-3">
              {visualGallery.map((item, idx) => (
                <div key={idx} className="rounded-lg overflow-hidden border border-slate-200 group">
                  <div className="relative h-32 overflow-hidden bg-slate-100">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <span className="absolute bottom-2 left-2 text-[10px] bg-slate-900/80 text-white px-2 py-0.5 rounded font-medium">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-2 bg-slate-50 text-[11px] font-medium text-slate-700">
                    {item.title}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Acta de Acabados Card */}
          <div className="bg-gradient-to-br from-pink-50 to-emerald-50/50 rounded-xl border border-pink-200 p-5 shadow-xs space-y-4">
            <h4 className="font-bold text-pink-950 text-sm">Resumen de Inversión</h4>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Inversión Total Adicionales:</span>
                <strong className="text-slate-900">${totalAddons.toFixed(2)} USD</strong>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Fecha Compromiso de Pago:</span>
                <strong className="text-amber-800">{acabados.paymentDueDate}</strong>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Registro Contable:</span>
                <span className="font-semibold text-emerald-700">
                  {acabados.registeredInAccountingStatement ? 'Registrado en Estado de Cuenta' : 'Pendiente Acta'}
                </span>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-pink-200/60">
              <button
                onClick={() => onOpenDigitalForm('ACTA_ACABADOS')}
                className="w-full py-2 bg-pink-800 hover:bg-pink-900 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition shadow-xs"
              >
                <PenTool className="w-3.5 h-3.5" /> Generar & Ver Acta de Acabados
              </button>

              {acabados.status !== 'CONFIRMADO_FIRMADO' && (
                <button
                  onClick={() => signActaAcabados(activeCase.id)}
                  className="w-full py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition shadow-xs"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Confirmar Firma & Enviar a Contabilidad
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
