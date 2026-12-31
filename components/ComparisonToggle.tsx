"use client";

type ComparisonToggleProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled: boolean;
};

/** Toggle switch animé pour activer la comparaison sémantique / mots-clés. */
export default function ComparisonToggle({
  checked,
  onChange,
  disabled,
}: ComparisonToggleProps) {
  return (
    <label className="flex items-center justify-center gap-3 text-sm text-slate-700 dark:text-slate-300">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`
          relative inline-flex h-6 w-11 shrink-0 cursor-pointer
          rounded-full border-2 border-transparent
          transition-colors duration-200 ease-in-out
          focus:outline-none focus:ring-4 focus:ring-indigo-500/20
          disabled:cursor-not-allowed disabled:opacity-50
          ${checked ? "bg-indigo-600" : "bg-slate-300 dark:bg-slate-600"}
        `}
      >
        <span
          aria-hidden="true"
          className={`
            pointer-events-none inline-block h-5 w-5
            rounded-full bg-white shadow-sm ring-0
            transition-transform duration-200 ease-in-out
            ${checked ? "translate-x-5" : "translate-x-0"}
          `}
        />
      </button>
      <span className="select-none">
        Comparer avec une recherche par mots-clés
      </span>
    </label>
  );
}
