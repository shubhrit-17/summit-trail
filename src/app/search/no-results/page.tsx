"use client";

import { useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { SearchNoResultsContent } from "@/components/SearchViews";

export default function SearchNoResultsPage() {
  const [query, setQuery] = useState("Zanskar Glacier 18000");

  return (
    <>
      <Header title="Explore" variant="brand" />
      <main className="flex flex-col relative w-full px-margin pt-16 pb-20 bg-surface">
        <SearchNoResultsContent query={query} onQueryChange={setQuery} />
      </main>
      <BottomNav activeTab="explore" />
    </>
  );
}
