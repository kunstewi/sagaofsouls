"use client";

import { Command } from "cmdk";
import { ArrowUpRight, Film, Images, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Wedding = {
  couple: string;
  albumUrl?: string;
  filmUrl?: string;
};

function words(value: string) {
  return value.toLowerCase().split(/[^\p{L}\p{M}\p{N}]+/u).filter(word => word && word !== "and");
}

export default function CoupleSearch({ weddings = [] }: { weddings?: Wedding[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const terms = words(query);
  const matches = terms.length ? weddings.filter(({ couple, albumUrl, filmUrl }) => {
    const names = words(couple);
    return (albumUrl || filmUrl) && terms.every(term => names.some(name => name.startsWith(term)));
  }) : [];

  useEffect(() => {
    function toggle(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      const modal = dialog.current;
      if (modal?.open) modal.close();
      else modal?.showModal();
    }
    document.addEventListener("keydown", toggle);
    return () => document.removeEventListener("keydown", toggle);
  }, []);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-keyshortcuts="Meta+k Control+k"
        onClick={() => dialog.current?.showModal()}
        className="flex h-11 w-full cursor-pointer items-center gap-3 rounded-full border border-border bg-background px-5 text-sm text-secondary shadow-sm shadow-primary/10 transition-colors hover:border-primary/50 focus-visible:outline-2 focus-visible:outline-primary"
      >
        <Search size={17} className="text-primary" aria-hidden />
        Search by couple name
        <kbd aria-hidden className="ml-auto hidden rounded-md border border-border bg-surface px-2 py-0.5 font-sans text-xs sm:block">⌘ K</kbd>
      </button>
      <dialog
        ref={dialog}
        aria-label="Find a wedding"
        onClose={() => setQuery("")}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="fixed inset-x-0 top-[12dvh] mx-auto w-[min(32rem,92vw)] rounded-2xl border border-border bg-background text-foreground shadow-2xl backdrop:bg-foreground/40 backdrop:backdrop-blur-sm"
      >
        <Command label="Search by couple name" shouldFilter={false}>
          <div className="flex items-center gap-3 border-b border-border pl-5 pr-2">
            <Search size={19} className="text-primary" aria-hidden />
            <Command.Input
              value={query}
              onValueChange={setQuery}
              placeholder="Search by couple name"
              className="h-16 min-w-0 flex-1 outline-none placeholder:text-secondary/70"
            />
            <button type="button" aria-label="Close search" onClick={() => dialog.current?.close()}
              className="grid size-11 cursor-pointer place-items-center rounded-full text-secondary hover:bg-surface">
              <X size={18} />
            </button>
          </div>
          <Command.List className="max-h-[48dvh] overflow-y-auto overscroll-contain p-2">
            {!matches.length && (
              <div role="status" className="px-4 py-7 text-center">
                <p className="font-heading text-2xl font-semibold text-primary">
                  {terms.length ? "No weddings found" : "Find a wedding"}
                </p>
                <p className="mt-1 text-sm text-secondary">
                  {!terms.length ? "Enter either partner’s name to find their photo album and film."
                    : weddings.length ? "Try another spelling or the other partner’s name."
                    : "Photo albums and films haven’t been added yet."}
                </p>
              </div>
            )}
            {matches.map(({ couple, albumUrl, filmUrl }) => (
              <Command.Group key={albumUrl || filmUrl} heading={couple}
                className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:font-heading [&_[cmdk-group-heading]]:text-2xl [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-primary">
                {([
                  ["Photo album", albumUrl, Images],
                  ["Film", filmUrl, Film],
                ] as const).map(([label, url, Icon]) => url && (
                  <Command.Item key={label} value={label + url} onSelect={() => window.location.assign(url)}
                    className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-3 text-sm data-[selected=true]:bg-surface">
                    <Icon size={18} aria-hidden />{label}
                    <ArrowUpRight size={16} aria-hidden className="ml-auto text-primary" />
                  </Command.Item>
                ))}
              </Command.Group>
            ))}
          </Command.List>
        </Command>
      </dialog>
    </>
  );
}
