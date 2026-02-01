"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { movieApi } from "@/src/entities/movie/api/movieApi";
import { MovieCard } from "@/src/entities/movie/ui/MovieCard";
import { LoadingSpinner } from "@/src/shared/ui/LoadingSpinner";
import { ErrorMessage } from "@/src/shared/ui/ErrorMessage";
import { useEffect, useRef } from "react";

interface MovieListProps {
  searchQuery?: string;
}

export function MovieList({ searchQuery }: MovieListProps) {
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: searchQuery && searchQuery.trim() ? ["movies", "search", searchQuery.trim()] : ["movies", "popular"],
    queryFn: ({ pageParam = 1 }) =>
      searchQuery && searchQuery.trim()
        ? movieApi.searchMovies(searchQuery.trim(), pageParam)
        : movieApi.getPopularMovies(pageParam),
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.total_pages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    initialPageParam: 1,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 }
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => {
      if (loadMoreRef.current) {
        observer.unobserve(loadMoreRef.current);
      }
    };
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (isError) {
    return (
      <ErrorMessage
        message={error instanceof Error ? error.message : "Failed to load movies"}
        onRetry={() => window.location.reload()}
      />
    );
  }

  const movies = data?.pages.flatMap((page) => page.results) || [];

  if (movies.length === 0) {
    return (
      <div className="text-center text-gray-400 py-12">
        <p>No movies found</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
      {hasNextPage && (
        <div ref={loadMoreRef} className="flex justify-center py-8">
          {isFetchingNextPage && <LoadingSpinner />}
        </div>
      )}
    </>
  );
}
