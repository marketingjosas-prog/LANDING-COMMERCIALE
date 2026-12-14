import logoBlu from '../assets/logo-blu.svg';
import logoBianco from '../assets/logo-bianco.svg';

interface JosasLogoProps {
  className?: string;
  variant?: 'blue' | 'white';
}

export function JosasLogo({ className = 'h-8 md:h-10', variant = 'blue' }: JosasLogoProps) {
  return (
    <img
      src={variant === 'white' ? logoBianco : logoBlu}
      alt="Josas Immobiliare"
      className={`w-auto object-contain object-left ${className}`}
    />
  );
}
