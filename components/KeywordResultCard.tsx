import type { SearchResult } from "@/lib/api";

type KeywordResultCardProps = {
  result: SearchResult;
  /** Rang du résultat (1 = plus pertinent). */
  rank: number;
};

/**
 * Carte d'un résultat par mots-clés. Le score BM25 n'a pas de maximum :
 * il est affiché tel quel, sans pourcentage ni barre.
 */
export default function KeywordResultCard({
  result,
  rank,
}: KeywordResultCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-slate-600 px-2 text-sm font-semibold text-white">
          #{rank}
        </span>
        <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-600/30 dark:text-slate-300">
          Score BM25 : {result.score.toFixed(2)}
        </span>
      </div>
      <p className="mt-4 leading-relaxed text-slate-700 dark:text-slate-200">
        {result.texte}
      </p>
    </article>
  );
}
