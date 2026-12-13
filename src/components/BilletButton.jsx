import { Ticket } from 'lucide-react';
import { useContenu } from '../data/contenu';
import { isTodo } from '../utils/content';

const TAILLES = {
  sm: 'px-4 py-2.5 text-sm',
  md: 'px-6 py-3.5 text-base',
  lg: 'px-8 py-4 text-lg',
  full: 'w-full px-6 py-4 text-base',
};

/** Bouton « Mon entrée gratuite » → billetterie Panda Tickets (lien modifiable dans /admin). */
export default function BilletButton({ size = 'md', className = '', ...rest }) {
  const lien = useContenu().event.liens.billet;
  if (isTodo(lien)) return null;

  return (
    <a
      href={lien}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn bg-snjk-green-dark text-white shadow-lg shadow-snjk-green/30 hover:bg-snjk-green ${TAILLES[size] ?? TAILLES.md} ${className}`}
      {...rest}
    >
      <Ticket className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} aria-hidden="true" />
      Mon entrée gratuite
      <span className="sr-only">(billetterie Panda Tickets, nouvel onglet)</span>
    </a>
  );
}
