"use client";

import { useEffect, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import ComparisonToggle from "@/components/ComparisonToggle";
import ComparisonView from "@/components/ComparisonView";
import ExampleQueries from "@/components/ExampleQueries";
import ResultList from "@/components/ResultList";
import SearchBar from "@/components/SearchBar";
import { useSearch } from "@/hooks/useSearch";
import { MIN_QUERY_LENGTH, RESULT_COUNT_OPTIONS } from "@/lib/api";

export default function Home() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const resultsRef = useRef<HTMLElement>(null);

  // Initialiser depuis l'URL si des paramètres sont présents.
  const initialQ = searchParams.get("q") ?? "";
  const initialK = Number(searchParams.get("k")) || 5;
  const initialCompare = searchParams.get("compare") === "1";

  const search = useSearch({
    initialQuery: initialQ,
    initialResultCount: RESULT_COUNT_OPTIONS.includes(initialK as 3 | 5 | 10)
      ? initialK
      : 5,
    initialComparing: initialCompare,
  });

  // Lancer la recherche au montage si l'URL contient une requête.
  const hasBootedRef = useRef(false);
  useEffect(() => {
    if (!hasBootedRef.current && initialQ.length >= MIN_QUERY_LENGTH) {
      hasBootedRef.current = true;
      search.handleSubmit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Synchroniser l'URL quand une recherche aboutit.
  useEffect(() => {
    if (
      search.status === "success" ||
      search.status === "empty"
    ) {
      const params = new URLSearchParams();
      params.set("q", search.submittedQuery);
      params.set("k", String(search.resultCount));
      if (search.isComparing) params.set("compare", "1");
      router.replace(`?${params.toString()}`, { scroll: false });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search.status, search.submittedQuery, search.resultCount, search.isComparing]);

  // Scroll doux vers les résultats après une recherche.
  useEffect(() => {
    if (search.status === "success" || search.status === "empty") {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [search.status, search.submittedQuery]);

  return (
    <div
      className={`mx-auto flex w-full flex-1 flex-col px-4 py-10 sm:py-16 ${search.isComparing ? "max-w-6xl" : "max-w-3xl"}`}
    >
      <header className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
          Recherche sémantique
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-base text-slate-600 dark:text-slate-400">
          Posez votre question en langage naturel : le moteur compare le sens de
          votre requête et renvoie les documents les plus proches.
        </p>
      </header>

      <div className="mt-8 flex flex-col gap-4">
        <SearchBar
          value={search.query}
          onChange={search.setQuery}
          onSubmit={search.handleSubmit}
          resultCount={search.resultCount}
          onResultCountChange={search.handleResultCountChange}
          isLoading={search.isLoading}
        />
        <ComparisonToggle
          checked={search.isComparing}
          onChange={search.handleComparisonChange}
          disabled={search.isLoading}
        />
        <ExampleQueries
          onSelect={search.handleExampleSelect}
          disabled={search.isLoading}
        />
      </div>

      <section className="mt-8 scroll-mt-4" ref={resultsRef} aria-live="polite">
        {search.status === "invalid" && (
          <Message
            tone="warning"
            title="Requête trop courte"
            detail={`Saisissez au moins ${MIN_QUERY_LENGTH} caractères pour lancer une recherche.`}
          />
        )}

        {search.status === "error" && search.errorMessage && (
          <Message
            tone="error"
            title={search.errorMessage.title}
            detail={search.errorMessage.detail}
          />
        )}

        {(search.status === "loading" ||
          search.status === "success" ||
          search.status === "empty") && (
          <>
            {!search.isLoading &&
              search.duration !== null &&
              search.keywordResults === null && (
                <p className="mb-3 text-sm text-slate-500 dark:text-slate-400">
                  {search.results.length} résultat
                  {search.results.length > 1 ? "s" : ""} en{" "}
                  <span className="font-medium text-slate-700 dark:text-slate-200">
                    {search.duration} ms
                  </span>
                </p>
              )}
            {!search.isLoading && search.keywordResults !== null ? (
              <ComparisonView
                comparison={{
                  semantique: search.results,
                  mots_cles: search.keywordResults,
                }}
                duration={search.duration}
              />
            ) : (
              <ResultList results={search.results} isLoading={search.isLoading} />
            )}
          </>
        )}
      </section>
    </div>
  );
}

type MessageProps = {
  tone: "warning" | "error";
  title: string;
  detail?: string;
};

function Message({ tone, title, detail }: MessageProps) {
  const toneClass =
    tone === "error"
      ? "border-red-200 bg-red-50 text-red-800 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-200"
      : "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200";

  return (
    <div className={`rounded-2xl border p-5 ${toneClass}`} role="alert">
      <p className="font-medium">{title}</p>
      {detail && <p className="mt-1 text-sm opacity-90">{detail}</p>}
    </div>
  );
}
