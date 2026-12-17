import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, Send, ShoppingBag } from 'lucide-react';
import { MenuItem, ORDER_PREFERENCES, THE_CROWN_INFO } from '../data/menuData';

export interface CartEntry {
  key: string;
  item: MenuItem;
  variant?: string;
  quantity: number;
}

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  entries: CartEntry[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
}

export const OrderDrawer: React.FC<OrderDrawerProps> = ({
  isOpen,
  onClose,
  entries,
  onUpdateQty,
  onRemove,
  onClear,
}) => {
  const [serviceType, setServiceType] = useState<'Delivery en Ica' | 'Recojo en Local' | 'Consumo en Local'>('Delivery en Ica');
  const [paymentMethod, setPaymentMethod] = useState<'Yape / Plin' | 'Efectivo' | 'Tarjeta'>('Yape / Plin');
  const [selectedPrefs, setSelectedPrefs] = useState<string[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [addressOrNotes, setAddressOrNotes] = useState('');

  if (!isOpen) return null;

  const togglePref = (pref: string) => {
    setSelectedPrefs((prev) =>
      prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref]
    );
  };

  const handleSendWhatsApp = () => {
    if (entries.length === 0) return;

    const lines: string[] = [
      `Hola *The Crown*! Quisiera realizar el siguiente pedido:`,
      '',
      ...entries.map(
        (e) =>
          `• ${e.quantity}x *${e.item.name}*${e.variant ? ` (${e.variant})` : ''}`
      ),
      '',
      `*Modalidad:* ${serviceType}`,
      `*Método de pago:* ${paymentMethod}`,
    ];

    if (selectedPrefs.length > 0) {
      lines.push(`*Preferencias:* ${selectedPrefs.join(', ')}`);
    }
    if (customerName.trim()) {
      lines.push(`*Nombre:* ${customerName.trim()}`);
    }
    if (addressOrNotes.trim()) {
      lines.push(`*Dirección / Notas:* ${addressOrNotes.trim()}`);
    }

    lines.push('', 'Por favor confírmenme el total y el tiempo estimado. ¡Gracias!');

    const url = `${THE_CROWN_INFO.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Tu Pedido"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#2A241E] bg-[#110F0D] text-[#FAF6EE] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#2A241E] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#D4A843]" />
            <h2 className="font-display text-xl font-bold">Tu Pedido</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar pedido"
            className="rounded-lg p-1.5 text-[#B8AFA3] hover:bg-[#1C1916] hover:text-[#FAF6EE]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {entries.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-base font-medium text-[#FAF6EE]">Tu pedido está vacío</p>
              <p className="mt-2 text-sm text-[#B8AFA3]">
                Agrega sánguches, combos o jugos naturales desde nuestra carta.
              </p>
            </div>
          ) : (
            <>
              {/* Items */}
              <div className="space-y-3">
                {entries.map((entry) => (
                  <div
                    key={entry.key}
                    className="flex items-center gap-3 rounded-xl border border-[#2A241E] bg-[#171411] p-3"
                  >
                    <img
                      src={entry.item.image}
                      alt={entry.item.name}
                      className="h-14 w-14 shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#FAF6EE]">
                        {entry.item.name}
                      </p>
                      {entry.variant && (
                        <p className="text-xs text-[#D4A843]">{entry.variant}</p>
                      )}
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.key, -1)}
                          aria-label="Disminuir cantidad"
                          className="flex h-6 w-6 items-center justify-center rounded-md border border-[#2A241E] bg-[#110F0D] text-[#FAF6EE] hover:border-[#D4A843]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-5 text-center text-xs font-bold tabular-nums">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.key, 1)}
                          aria-label="Aumentar cantidad"
                          className="flex h-6 w-6 items-center justify-center rounded-md border border-[#2A241E] bg-[#110F0D] text-[#FAF6EE] hover:border-[#D4A843]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(entry.key)}
                      aria-label={`Eliminar ${entry.item.name}`}
                      className="p-1.5 text-[#8E8579] hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Service Mode */}
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#B8AFA3]">
                  Modalidad
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(['Delivery en Ica', 'Recojo en Local', 'Consumo en Local'] as const).map(
                    (mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setServiceType(mode)}
                        className={`rounded-lg border px-2 py-2 text-xs font-medium transition-colors ${
                          serviceType === mode
                            ? 'border-[#D4A843] bg-[#D4A843]/15 text-[#E9C46A]'
                            : 'border-[#2A241E] bg-[#171411] text-[#B8AFA3] hover:text-[#FAF6EE]'
                        }`}
                      >
                        {mode}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#B8AFA3]">
                  Método de Pago
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(['Yape / Plin', 'Efectivo', 'Tarjeta'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`rounded-lg border px-2 py-2 text-xs font-medium transition-colors ${
                        paymentMethod === method
                          ? 'border-[#D4A843] bg-[#D4A843]/15 text-[#E9C46A]'
                          : 'border-[#2A241E] bg-[#171411] text-[#B8AFA3] hover:text-[#FAF6EE]'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preferences */}
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#B8AFA3]">
                  Preferencias Rápidas
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {ORDER_PREFERENCES.map((pref) => {
                    const active = selectedPrefs.includes(pref);
                    return (
                      <button
                        key={pref}
                        type="button"
                        onClick={() => togglePref(pref)}
                        className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                          active
                            ? 'border-[#D4A843] bg-[#D4A843]/20 text-[#E9C46A]'
                            : 'border-[#2A241E] bg-[#171411] text-[#B8AFA3] hover:text-[#FAF6EE]'
                        }`}
                      >
                        {pref}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Customer Details */}
              <div className="space-y-3">
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Tu nombre"
                  aria-label="Tu nombre"
                  className="w-full rounded-lg border border-[#2A241E] bg-[#171411] px-3.5 py-2.5 text-sm text-[#FAF6EE] placeholder:text-[#8E8579] focus:border-[#D4A843] focus:outline-none"
                />
                <textarea
                  rows={2}
                  value={addressOrNotes}
                  onChange={(e) => setAddressOrNotes(e.target.value)}
                  placeholder={
                    serviceType === 'Delivery en Ica'
                      ? 'Dirección exacta en Ica y referencia...'
                      : 'Notas adicionales (hora de llegada, cremas, etc.)'
                  }
                  aria-label="Dirección o notas"
                  className="w-full rounded-lg border border-[#2A241E] bg-[#171411] px-3.5 py-2.5 text-sm text-[#FAF6EE] placeholder:text-[#8E8579] focus:border-[#D4A843] focus:outline-none"
                />
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {entries.length > 0 && (
          <div className="border-t border-[#2A241E] bg-[#141210] px-5 py-4 space-y-2.5">
            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D4A843] px-5 py-3 text-sm font-bold text-[#0B0A09] transition-colors hover:bg-[#E9C46A]"
            >
              <Send className="h-4 w-4" />
              <span>Enviar Pedido por WhatsApp</span>
            </button>
            <button
              type="button"
              onClick={onClear}
              className="w-full py-1.5 text-xs font-medium text-[#8E8579] hover:text-[#FAF6EE]"
            >
              Vaciar pedido
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
