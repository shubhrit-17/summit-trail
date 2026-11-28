"use client";

import { useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { SearchMatchingContent } from "@/components/SearchViews";

export default function SearchResultsPage() {
  const [query, setQuery] = useState("Kedar");

  return (
    <>
      <Header title="Explore" variant="brand" />
      <main className="flex flex-col relative w-full px-margin pt-16 pb-20 bg-surface">
        <SearchMatchingContent query={query} onQueryChange={setQuery} />
      </main>
      <BottomNav activeTab="explore" />
    </>
  );
}
