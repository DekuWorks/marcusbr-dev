"use client";

import { useState, type FormEvent } from "react";
import Button from "@/components/Button";

export default function CommandGate() {
  const [message, setMessage] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(
      "Sign-in is not available on this public static site. Command Center access stays private and is not included in this release.",
    );
  };

  return (
    <div className="mx-auto max-w-xl">
      <p className="v2-kicker">Public gate</p>
      <h1 id="command-heading" className="mt-2 text-3xl font-bold text-cream">
        Command Center
      </h1>
      <p className="mt-4 text-muted">
        The founder dashboard is private. This page does not load operational
        records, finance, documents, or partner data. Authentication will be
        added in a later private slice.
      </p>

      <form
        className="mt-8 space-y-4 rounded-2xl border border-gold-border bg-card/80 p-6"
        onSubmit={onSubmit}
      >
        <label className="block text-sm text-muted">
          Email
          <input
            type="email"
            name="email"
            autoComplete="username"
            className="mt-1 min-h-11 w-full rounded-lg border border-jade-border bg-background-secondary px-3 text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade"
          />
        </label>
        <label className="block text-sm text-muted">
          Password
          <input
            type="password"
            name="password"
            autoComplete="current-password"
            className="mt-1 min-h-11 w-full rounded-lg border border-jade-border bg-background-secondary px-3 text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade"
          />
        </label>
        <Button
          type="button"
          variant="gold"
          className="min-h-11 w-full"
          onClick={() =>
            setMessage(
              "Sign-in is not available on this public static site. Command Center access stays private and is not included in this release.",
            )
          }
        >
          Sign in
        </Button>
        {message && (
          <p className="text-sm text-gold-light" role="status">
            {message}
          </p>
        )}
      </form>
    </div>
  );
}
