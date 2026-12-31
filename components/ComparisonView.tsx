import type { ReactNode } from "react";
import KeywordResultCard from "@/components/KeywordResultCard";
import ResultList from "@/components/ResultList";
import type { SearchComparison } from "@/lib/api";

type ComparisonViewProps = {
  comparison: SearchComparison;
  /** Durée totale de la requête (ms), affichée au-dessus des colonnes. */
  duration: number | null;
};

/** Résultats des deux méthodes, côte à côte sur grand écran. */
export default function ComparisonView({
  comparison,
  duration,
}: ComparisonViewProps) {
  const { semantique, mots_cles: motsCles } = comparison;

  return (
    <div>
      {duration !== null && (
        <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
          {Math.max(semantique.length, motsCles.length)} résultat
          {Math.max(semantique.length, motsCles.length) > 1 ? "s" : ""}{" "}
          par méthode en{" "}
          <span className="font-medium text-slate-700 dark:text-slate-200">
            {duration} ms
          </span>
        </p>
      )}
      <div className="grid gap-8 lg:grid-cols-2">
        <Column title="Mots-clés" subtitle="Cherche les mots exacts (BM25)">
          {motsCles.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-slate-300 bg-white/60 p-10 text-center text-slate-700 dark:border-slate-700 dark:bg-slate-800/40 dark:text-slate-200">
              Aucun document ne contient les mots de la requête.
            </p>
          ) : (
            <ol className="flex flex-col gap-4">
              {motsCles.map((result, index) => (
                <li key={result.texte}>
                  <KeywordResultCard result={result} rank={index + 1} />
                </li>
              ))}
            </ol>
          )}
        </Column>
        <Column title="Sémantique" subtitle="Compare le sens (embeddings)">
          <ResultList results={semantique} isLoading={false} />
        </Column>
      </div>
    </div>
  );
}

type ColumnProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

function Column({ title, subtitle, children }: ColumnProps) {
  return (
    <div>
      <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
        {title}
      </h2>
      <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
        {subtitle}
      </p>
      {children}
    </div>
  );
}
