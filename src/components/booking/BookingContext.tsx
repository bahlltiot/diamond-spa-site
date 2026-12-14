import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { BookingPayload } from '../../lib/booking';
import { BookingModal } from './BookingModal';

interface BookingContextValue {
  open: (prefill?: Partial<BookingPayload>) => void;
  close: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [prefill, setPrefill] = useState<Partial<BookingPayload>>({});

  const open = useCallback((values?: Partial<BookingPayload>) => {
    setPrefill(values ?? {});
    setOpen(true);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  const value = useMemo(() => ({ open, close }), [open, close]);

  return (
    <BookingContext.Provider value={value}>
      {children}
      <BookingModal open={isOpen} onClose={close} prefill={prefill} />
    </BookingContext.Provider>
  );
}

export function useBooking(): BookingContextValue {
  const context = useContext(BookingContext);
  if (!context) throw new Error('useBooking must be used inside BookingProvider');
  return context;
}
