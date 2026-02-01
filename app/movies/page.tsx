"use client";

import { useState } from "react";
import { MovieList } from "@/src/widgets/movie-list/ui/MovieList";
import { SearchInput } from "@/src/features/movie-search/ui/SearchInput";

export default function MoviesPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-gray-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8 text-center">
          Popular Movies
        </h1>
        <SearchInput onSearch={setSearchQuery} />
        <MovieList searchQuery={searchQuery || undefined} />
      </div>
    </div>
  );
}

