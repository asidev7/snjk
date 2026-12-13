/** Petit rappel décoratif des couleurs du drapeau béninois. */
export default function FlagStripe({ className = 'h-1' }) {
  return (
    <div className={`flex w-full ${className}`} aria-hidden="true">
      <span className="flex-1 bg-snjk-green" />
      <span className="flex-1 bg-snjk-yellow" />
      <span className="flex-1 bg-snjk-red" />
    </div>
  );
}
