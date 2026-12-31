"use client";

import { useCallback, useEffect, useRef, useReducer } from "react";
import {
  API_URL,
  ApiError,
  compareSearches,
  MIN_QUERY_LENGTH,
  searchDocuments,
  type SearchResult,
} from "@/lib/api";

// ─── Types ───────────────────────────────────────────────────────────

type SearchStatus =
  | "idle"
  | "loading"
  | "success"
  | "empty"
  | "invalid"
  | "error";

type ErrorMessage = { title: string; detail: string };

type SearchState = {
  query: string;
  resultCount: number;
  isComparing: boolean;
  status: SearchStatus;
  results: SearchResult[];
  keywordResults: SearchResult[] | null;
  duration: number | null;
  errorMessage: ErrorMessage | null;
  /** Dernière requête réellement envoyée (sert à relancer si k change). */
  submittedQuery: string;
};

// ─── Actions ─────────────────────────────────────────────────────────

type Action =
  | { type: "SET_QUERY"; query: string }
  | { type: "SET_RESULT_COUNT"; count: number }
  | { type: "SET_COMPARING"; comparing: boolean }
  | { type: "SEARCH_INVALID" }
  | { type: "SEARCH_START"; submittedQuery: string }
  | {
      type: "SEARCH_SUCCESS";
      results: SearchResult[];
      keywordResults: SearchResult[] | null;
      duration: number;
    }
  | { type: "SEARCH_ERROR"; error: ErrorMessage };

// ─── Reducer ─────────────────────────────────────────────────────────

function reducer(state: SearchState, action: Action): SearchState {
  switch (action.type) {
    case "SET_QUERY":
      return { ...state, query: action.query };

    case "SET_RESULT_COUNT":
      return { ...state, resultCount: action.count };

    case "SET_COMPARING":
      return { ...state, isComparing: action.comparing };

    case "SEARCH_INVALID":
      return {
        ...state,
        status: "invalid",
        submittedQuery: "",
        results: [],
        keywordResults: null,
        duration: null,
      };

    case "SEARCH_START":
      return {
        ...state,
        status: "loading",
        duration: null,
        submittedQuery: action.submittedQuery,
      };

    case "SEARCH_SUCCESS":
      return {
        ...state,
        status: action.results.length > 0 ? "success" : "empty",
        results: action.results,
        keywordResults: action.keywordResults,
        duration: action.duration,
      };

    case "SEARCH_ERROR":
      return {
        ...state,
        status: "error",
        results: [],
        keywordResults: null,
        duration: null,
        errorMessage: action.error,
      };
  }
}

// ─── Helpers ─────────────────────────────────────────────────────────

function isAbortError(error: unknown): boolean {
  return error instanceof Error && error.name === "AbortError";
}

function getErrorMessage(error: unknown): ErrorMessage {
  if (error instanceof ApiError) {
    return { title: "La recherche a échoué", detail: error.message };
  }
  if (error instanceof Error && error.name === "TimeoutError") {
    return {
      title: "Le serveur met trop de temps à répondre",
      detail: "Réessayez dans quelques instants.",
    };
  }
  return {
    title: "Le serveur est injoignable, vérifiez que le backend tourne",
    detail: `Impossible de contacter l'API à l'adresse ${API_URL}.`,
  };
}

// ─── Hook ────────────────────────────────────────────────────────────

type UseSearchOptions = {
  /** Valeurs initiales (ex. depuis les query params de l'URL). */
  initialQuery?: string;
  initialResultCount?: number;
  initialComparing?: boolean;
};

export function useSearch(options: UseSearchOptions = {}) {
  const {
    initialQuery = "",
    initialResultCount = 5,
    initialComparing = false,
  } = options;

  const [state, dispatch] = useReducer(reducer, {
    query: initialQuery,
    resultCount: initialResultCount,
    isComparing: initialComparing,
    status: "idle",
    results: [],
    keywordResults: null,
    duration: null,
    errorMessage: null,
    submittedQuery: "",
  });

  const abortRef = useRef<AbortController | null>(null);

  // Annule la requête en cours si le composant est démonté.
  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  /**
   * Lance une recherche : valide la requête, annule la précédente,
   * appelle l'API et met à jour l'état.
   */
  const runSearch = useCallback(
    async (rawQuery: string, k: number, compare: boolean) => {
      const trimmed = rawQuery.trim();

      if (trimmed.length < MIN_QUERY_LENGTH) {
        abortRef.current?.abort();
        dispatch({ type: "SEARCH_INVALID" });
        return;
      }

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      dispatch({ type: "SEARCH_START", submittedQuery: trimmed });

      const startedAt = performance.now();

      try {
        const { semantique, mots_cles: motsCles } = compare
          ? await compareSearches(trimmed, k, controller.signal)
          : {
              semantique: await searchDocuments(trimmed, k, controller.signal),
              mots_cles: null,
            };

        if (controller.signal.aborted) return;

        dispatch({
          type: "SEARCH_SUCCESS",
          results: semantique,
          keywordResults: motsCles,
          duration: Math.round(performance.now() - startedAt),
        });
      } catch (error) {
        if (isAbortError(error)) return;
        dispatch({ type: "SEARCH_ERROR", error: getErrorMessage(error) });
      }
    },
    [],
  );

  // ─── Callbacks exposés ───────────────────────────────────────────

  const setQuery = useCallback((query: string) => {
    dispatch({ type: "SET_QUERY", query });
  }, []);

  const handleSubmit = useCallback(() => {
    void runSearch(state.query, state.resultCount, state.isComparing);
  }, [state.query, state.resultCount, state.isComparing, runSearch]);

  const handleExampleSelect = useCallback(
    (example: string) => {
      dispatch({ type: "SET_QUERY", query: example });
      void runSearch(example, state.resultCount, state.isComparing);
    },
    [state.resultCount, state.isComparing, runSearch],
  );

  const handleResultCountChange = useCallback(
    (count: number) => {
      dispatch({ type: "SET_RESULT_COUNT", count });
      if (state.submittedQuery.length >= MIN_QUERY_LENGTH) {
        void runSearch(state.submittedQuery, count, state.isComparing);
      }
    },
    [state.submittedQuery, state.isComparing, runSearch],
  );

  const handleComparisonChange = useCallback(
    (compare: boolean) => {
      dispatch({ type: "SET_COMPARING", comparing: compare });
      if (state.submittedQuery.length >= MIN_QUERY_LENGTH) {
        void runSearch(state.submittedQuery, state.resultCount, compare);
      }
    },
    [state.submittedQuery, state.resultCount, runSearch],
  );

  return {
    ...state,
    isLoading: state.status === "loading",
    setQuery,
    handleSubmit,
    handleExampleSelect,
    handleResultCountChange,
    handleComparisonChange,
  };
}
