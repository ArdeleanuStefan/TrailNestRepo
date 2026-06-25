import { useState } from 'react';
import { X, Calendar, Users, CreditCard, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { formatPrice, cn } from '@/lib/utils';
import { t } from '@/lib/i18n';
import { useUserStore } from '@/stores/userStore';
import { useToastStore } from '@/stores/toastStore';
import type { Glamping } from '@/types';

const STEPS = [
  { id: 1, label: 'Selectare dată' },
  { id: 2, label: 'Selectare opțiuni' },
  { id: 3, label: 'Confirmare rezervare' },
  { id: 4, label: 'Plată' },
] as const;

interface BookingModalProps {
  glamping: Glamping | null;
  onClose: () => void;
}

export function BookingModal({ glamping, onClose }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [breakfast, setBreakfast] = useState(false);
  const [lateCheckout, setLateCheckout] = useState(false);
  const [parking, setParking] = useState(true);
  const addReservation = useUserStore((s) => s.addReservation);
  const addToast = useToastStore((s) => s.addToast);

  if (!glamping) return null;

  const nights =
    checkIn && checkOut
      ? Math.max(
          1,
          Math.ceil(
            (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86400000,
          ),
        )
      : 1;
  const optionsExtra = (breakfast ? 25 : 0) + (lateCheckout ? 35 : 0) + (parking ? 15 : 0);
  const total = glamping.price * nights + optionsExtra * nights;

  const resetAndClose = () => {
    setStep(1);
    setCheckIn('');
    setCheckOut('');
    onClose();
  };

  const handleNext = () => {
    if (step === 1 && (!checkIn || !checkOut)) {
      addToast('Selectează datele de check-in și check-out', 'error');
      return;
    }
    if (step < 4) setStep(step + 1);
  };

  const handlePay = () => {
    addReservation({
      id: `res-${Date.now()}`,
      glampingId: glamping.id,
      glampingName: glamping.name,
      checkIn,
      checkOut,
      guests,
      total,
      status: 'confirmed',
    });
    addToast('Rezervare confirmată!', 'success');
    resetAndClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={resetAndClose} aria-hidden />
      <div
        role="dialog"
        aria-modal
        aria-labelledby="booking-title"
        className="relative w-full sm:max-w-lg bg-white dark:bg-forest-900 rounded-t-3xl sm:rounded-3xl shadow-2xl animate-slide-up max-h-[90vh] overflow-y-auto"
      >
        <div className="p-6 border-b border-forest-100 dark:border-forest-800">
          <div className="flex items-center justify-between mb-4">
            <h2 id="booking-title" className="text-lg font-semibold text-forest-900 dark:text-beige-50">
              Rezervare locație
            </h2>
            <button
              type="button"
              onClick={resetAndClose}
              className="p-2 rounded-lg hover:bg-forest-100 dark:hover:bg-forest-800"
              aria-label={t.booking.close}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex gap-1">
            {STEPS.map((s) => (
              <div
                key={s.id}
                className={cn(
                  'flex-1 h-1.5 rounded-full transition-colors',
                  step >= s.id ? 'bg-forest-600' : 'bg-forest-200 dark:bg-forest-700',
                )}
                title={s.label}
              />
            ))}
          </div>
          <p className="text-xs text-forest-500 mt-2">{STEPS[step - 1].label}</p>
        </div>

        <div className="p-6">
          {step === 1 && (
            <div className="space-y-4">
              <p className="text-sm font-medium text-forest-800 dark:text-beige-100">{glamping.name}</p>
              <label className="block">
                <span className="text-sm font-medium flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4" /> {t.booking.checkIn}
                </span>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-forest-200 dark:border-forest-700 bg-beige-50 dark:bg-forest-950"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4" /> {t.booking.checkOut}
                </span>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-forest-200 dark:border-forest-700 bg-beige-50 dark:bg-forest-950"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium flex items-center gap-2 mb-2">
                  <Users className="w-4 h-4" /> Oaspeți
                </span>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl border border-forest-200 dark:border-forest-700 bg-beige-50 dark:bg-forest-950"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'oaspete' : 'oaspeți'}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3">
              <p className="text-sm text-forest-600 dark:text-forest-400 mb-4">
                Facilități și servicii suplimentare
              </p>
              {[
                { key: 'breakfast', label: t.booking.breakfast, checked: breakfast, set: setBreakfast },
                { key: 'late', label: t.booking.lateCheckout, checked: lateCheckout, set: setLateCheckout },
                { key: 'parking', label: t.booking.parking, checked: parking, set: setParking },
              ].map(({ key, label, checked, set }) => (
                <label
                  key={key}
                  className="flex items-center gap-3 p-4 rounded-xl border border-forest-100 dark:border-forest-800 cursor-pointer hover:bg-forest-50 dark:hover:bg-forest-800/50"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => set(e.target.checked)}
                    className="w-5 h-5 accent-forest-600"
                  />
                  <span className="text-sm font-medium">{label}</span>
                </label>
              ))}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 text-sm">
              <div className="p-4 rounded-xl bg-forest-50 dark:bg-forest-800/50 space-y-2">
                <p>
                  <span className="text-forest-500">Locație:</span> {glamping.name}
                </p>
                <p>
                  <span className="text-forest-500">Perioadă:</span> {checkIn} → {checkOut} ({nights}{' '}
                  {nights === 1 ? 'noapte' : 'nopți'})
                </p>
                <p>
                  <span className="text-forest-500">Oaspeți:</span> {guests}
                </p>
                {breakfast && <p>✓ Mic dejun inclus</p>}
                {lateCheckout && <p>{t.booking.lateCheckoutIncluded}</p>}
                {parking && <p>✓ Parcare</p>}
              </div>
              <p className="text-2xl font-bold">{formatPrice(total)}</p>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <p className="text-sm text-forest-600 dark:text-forest-400 flex items-center gap-2">
                <CreditCard className="w-4 h-4" /> Plată securizată (demo)
              </p>
              <input
                type="text"
                placeholder="Număr card"
                className="w-full px-4 py-3 rounded-xl border border-forest-200 dark:border-forest-700 bg-beige-50 dark:bg-forest-950"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="px-4 py-3 rounded-xl border border-forest-200 dark:border-forest-700 bg-beige-50 dark:bg-forest-950"
                />
                <input
                  type="text"
                  placeholder="CVC"
                  className="px-4 py-3 rounded-xl border border-forest-200 dark:border-forest-700 bg-beige-50 dark:bg-forest-950"
                />
              </div>
              <p className="text-lg font-bold">Total: {formatPrice(total)}</p>
            </div>
          )}
        </div>

        <div className="p-6 pt-0 flex gap-3">
          {step > 1 && (
            <Button type="button" variant="outline" className="flex-1" onClick={() => setStep(step - 1)}>
              {t.common.back_step}
            </Button>
          )}
          {step < 4 ? (
            <Button type="button" className="flex-1" onClick={handleNext}>
              {t.common.continue}
            </Button>
          ) : (
            <Button type="button" className="flex-1" onClick={handlePay}>
              <Check className="w-4 h-4" /> Plătește
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
