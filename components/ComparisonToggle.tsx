"use client";

type ComparisonToggleProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Désactive la case pendant une recherche. */
  disabled: boolean;
};

/** Case à cocher qui active l'affichage des deux méthodes côte à côte. */
export default function ComparisonToggle({
  checked,
  onChange,
  disabled,
}: ComparisonToggleProps) {
  return (
    <label className="flex items-center justify-center gap-2 text-sm text-slate-700 dark:text-slate-300">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        disabled={disabled}
        className="h-4 w-4 accent-indigo-600"
      />
      Comparer avec une recherche par mots-clés
    </label>
  );
}
