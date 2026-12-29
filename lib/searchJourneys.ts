export type SearchJourney = {
  query: string;
  /** Textes candidats, de haut en bas. */
  candidates: readonly [string, string, string];
  /** Position du candidat le plus proche par le sens. */
  matchIndex: 0 | 1 | 2;
};

/** Exemples tirés du corpus : la requête et son résultat n'ont aucun mot en commun. */
export const SEARCH_JOURNEYS: readonly SearchJourney[] = [
  {
    query: "automobile propre",
    candidates: ["recette de pizza", "voiture électrique", "musique classique"],
    matchIndex: 1,
  },
  {
    query: "trouver du travail",
    candidates: ["postuler à un emploi", "système solaire", "cycle de l'eau"],
    matchIndex: 0,
  },
  {
    query: "dormir mieux",
    candidates: ["base de données", "tour Eiffel", "un bon sommeil"],
    matchIndex: 2,
  },
  {
    query: "jogging",
    candidates: ["riz cantonais", "courir régulièrement", "éclipse de soleil"],
    matchIndex: 1,
  },
];
