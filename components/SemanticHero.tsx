import SearchFlow from "@/components/SearchFlow";

const TITLE = "Recherche sémantique";

/** Titre animé, suivi du parcours d'une recherche par le sens. */
export default function SemanticHero() {
  return (
    <>
      <h1>
        <span className="sr-only">{TITLE}</span>
        <svg
          viewBox="0 0 560 80"
          aria-hidden="true"
          className="mx-auto w-full max-w-xl"
        >
          <text
            x="280"
            y="54"
            textAnchor="middle"
            className="hero-title fill-slate-900 stroke-indigo-600 text-[48px] font-bold tracking-tight dark:fill-slate-50 dark:stroke-indigo-400"
          >
            {TITLE}
          </text>
        </svg>
      </h1>
      <SearchFlow />
    </>
  );
}
