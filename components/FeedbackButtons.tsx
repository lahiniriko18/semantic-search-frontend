"use client";

import { useState } from "react";
import { sendFeedback } from "@/lib/api";

type FeedbackButtonsProps = {
  /** Requête qui a produit le résultat. */
  query: string;
  documentId: number;
};

type FeedbackStatus = "idle" | "sending" | "sent" | "error";

/** Avis sur un résultat, utilisé par le backend pour améliorer le classement. */
export default function FeedbackButtons({
  query,
  documentId,
}: FeedbackButtonsProps) {
  const [status, setStatus] = useState<FeedbackStatus>("idle");

  async function handleClick(isUseful: boolean) {
    setStatus("sending");
    try {
      await sendFeedback(query, documentId, isUseful);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p
        role="status"
        className="mt-4 text-sm text-slate-500 dark:text-slate-400"
      >
        Merci pour votre avis.
      </p>
    );
  }

  const buttonClass =
    "rounded-full border border-slate-200 px-3 py-1 transition hover:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:hover:border-indigo-500";

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
      <span>Ce résultat est-il utile ?</span>
      <button
        type="button"
        onClick={() => void handleClick(true)}
        disabled={status === "sending"}
        aria-label="Résultat utile"
        className={buttonClass}
      >
        👍
      </button>
      <button
        type="button"
        onClick={() => void handleClick(false)}
        disabled={status === "sending"}
        aria-label="Résultat inutile"
        className={buttonClass}
      >
        👎
      </button>
      {status === "error" && (
        <span role="alert" className="text-red-600 dark:text-red-300">
          Avis non envoyé, réessayez.
        </span>
      )}
    </div>
  );
}
