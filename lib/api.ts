/**
 * Couche d'accès à l'API du backend FastAPI.
 *
 * Le frontend ne contient AUCUNE logique métier : le calcul des embeddings et
 * de la similarité cosinus reste entièrement dans le backend. Ce module se
 * contente d'envoyer une requête HTTP et de typer la réponse.
 */

/** Document renvoyé par le moteur de recherche sémantique. */
export type SearchResult = {
  /** Identifiant du document. */
  id: number;
  /** Contenu textuel du document. */
  texte: string;
  /**
   * Plus c'est haut, plus c'est pertinent : probabilité (entre 0 et 1) avec le
   * classement appris, similarité cosinus (entre -1 et 1) en recherche
   * sémantique, score BM25 (sans maximum) par mots-clés.
   */
  score: number;
};

/** Résultats d'une même requête avec les deux méthodes de recherche. */
export type SearchComparison = {
  semantique: SearchResult[];
  mots_cles: SearchResult[];
};

/**
 * URL de base du backend.
 * Lue depuis la variable d'environnement `NEXT_PUBLIC_API_URL`
 * (voir `.env.local`). Une valeur par défaut est fournie pour le développement.
 */
export const API_URL: string =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

/** Longueur minimale acceptée par l'API pour la requête `q`. */
export const MIN_QUERY_LENGTH = 2;

/** Longueur maximale acceptée par l'API pour la requête `q`. */
export const MAX_QUERY_LENGTH = 500;

/** Délai au-delà duquel une requête sans réponse est abandonnée. */
const REQUEST_TIMEOUT_MS = 15_000;

/** Nombre de résultats proposés par le sélecteur. */
export const RESULT_COUNT_OPTIONS = [3, 5, 10] as const;

/** Erreur personnalisée pour distinguer les erreurs HTTP des erreurs réseau. */
export class ApiError extends Error {
  /** Code HTTP renvoyé par le serveur (si disponible). */
  readonly status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

function isSearchResult(value: unknown): value is SearchResult {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "number" &&
    "texte" in value &&
    typeof value.texte === "string" &&
    "score" in value &&
    typeof value.score === "number"
  );
}

function isSearchResultList(value: unknown): value is SearchResult[] {
  return Array.isArray(value) && value.every(isSearchResult);
}

function isSearchComparison(value: unknown): value is SearchComparison {
  return (
    typeof value === "object" &&
    value !== null &&
    "semantique" in value &&
    isSearchResultList(value.semantique) &&
    "mots_cles" in value &&
    isSearchResultList(value.mots_cles)
  );
}

/**
 * Envoie une requête `GET <path>?q=...&k=...` et vérifie la réponse.
 *
 * @param q      Requête en langage naturel (2 caractères minimum).
 * @param k      Nombre de résultats souhaités.
 * @param signal Signal d'annulation permettant d'ignorer une requête périmée.
 * @throws {ApiError} Si le serveur répond avec un code d'erreur ou une réponse invalide.
 */
async function fetchResults<T>(
  path: string,
  isValid: (value: unknown) => value is T,
  q: string,
  k: number,
  signal?: AbortSignal,
): Promise<T> {
  const timeout = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
  const url = new URL(path, API_URL);
  url.searchParams.set("q", q);
  url.searchParams.set("k", String(k));

  // `fetch` natif uniquement : aucune dépendance externe (pas d'axios).
  const response = await fetch(url.toString(), {
    method: "GET",
    headers: { Accept: "application/json" },
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
  });

  if (!response.ok) {
    throw new ApiError(
      `Le serveur a répondu avec le code HTTP ${response.status}.`,
      response.status,
    );
  }

  const data: unknown = await response.json();

  if (!isValid(data)) {
    throw new ApiError("Le serveur a renvoyé une réponse invalide.");
  }

  return data;
}

/** Renvoie les documents les plus pertinents. */
export function searchDocuments(
  q: string,
  k: number,
  signal?: AbortSignal,
): Promise<SearchResult[]> {
  return fetchResults("/search", isSearchResultList, q, k, signal);
}

/** Renvoie les résultats sémantiques et ceux par mots-clés. */
export function compareSearches(
  q: string,
  k: number,
  signal?: AbortSignal,
): Promise<SearchComparison> {
  return fetchResults("/compare", isSearchComparison, q, k, signal);
}

/** Enregistre l'avis d'un utilisateur sur un résultat. */
export async function sendFeedback(
  query: string,
  documentId: number,
  isUseful: boolean,
): Promise<void> {
  const response = await fetch(new URL("/feedback", API_URL).toString(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ q: query, id: documentId, utile: isUseful }),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new ApiError(
      `Le serveur a répondu avec le code HTTP ${response.status}.`,
      response.status,
    );
  }
}
