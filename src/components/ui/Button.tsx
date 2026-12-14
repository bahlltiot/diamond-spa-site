import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useBooking } from '../booking/BookingContext';
import type { BookingPayload } from '../../lib/booking';

type Variant = 'solid' | 'ghost' | 'light';

interface Props {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  to?: string;
  href?: string;
  onClick?: () => void;
  booking?: Partial<BookingPayload>;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

export function Button({
  children,
  variant = 'solid',
  className = '',
  to,
  href,
  onClick,
  booking,
  type = 'button',
  ariaLabel,
}: Props) {
  const { open } = useBooking();
  const classes = ['button', `button--${variant}`, className].filter(Boolean).join(' ');

  if (booking) {
    return (
      <button className={classes} type={type} onClick={() => open(booking)} aria-label={ariaLabel}>
        {children}
      </button>
    );
  }

  if (to) {
    return (
      <Link className={classes} to={to} onClick={onClick} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a className={classes} href={href} target="_blank" rel="noopener noreferrer" onClick={onClick} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} type={type} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </button>
  );
}
