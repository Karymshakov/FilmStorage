"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { movieApi } from "@/src/entities/movie/api/movieApi";
import { LoadingSpinner } from "@/src/shared/ui/LoadingSpinner";
import { ErrorMessage } from "@/src/shared/ui/ErrorMessage";
import { formatDate, formatRating, getImageUrl } from "@/src/shared/lib/utils";

export default function MovieDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const movieId = Number(params.id);

  const { data: movie, isLoading, isError, error } = useQuery({
    queryKey: ["movie", movieId],
    queryFn: () => movieApi.getMovieById(movieId),
    enabled: !!movieId,
  });

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (isError || !movie) {
    return (
      <ErrorMessage
        message={error instanceof Error ? error.message : "Failed to load movie details"}
        onRetry={() => router.refresh()}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="relative h-[60vh] w-full overflow-hidden">
        {movie.backdrop_path && (
          <Image
            src={getImageUrl(movie.backdrop_path, "original")}
            alt={movie.title}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <Link
            href="/movies"
            className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-yellow-400 text-black rounded-lg hover:bg-yellow-500 transition-colors font-semibold"
          >
            ← Back to Movies
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-shrink-0">
            <div className="relative w-64 h-96 rounded-lg overflow-hidden shadow-2xl">
              <Image
                src={getImageUrl(movie.poster_path, "original")}
                alt={movie.title}
                fill
                className="object-cover"
                sizes="256px"
              />
            </div>
          </div>

          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{movie.title}</h1>
            
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-yellow-400 text-2xl font-bold">
                  {formatRating(movie.vote_average)}
                </span>
                <span className="text-gray-400">/ 10</span>
              </div>
              <span className="text-gray-400">•</span>
              <span className="text-gray-300">{formatDate(movie.release_date)}</span>
              {movie.runtime && (
                <>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-300">{movie.runtime} min</span>
                </>
              )}
            </div>

            {movie.genres && movie.genres.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {movie.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-300"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            <div className="mb-6">
              <h2 className="text-2xl font-semibold mb-3">Overview</h2>
              <p className="text-gray-300 leading-relaxed">{movie.overview}</p>
            </div>

            {movie.credits?.cast && movie.credits.cast.length > 0 && (
              <div className="mb-6">
                <h2 className="text-2xl font-semibold mb-4">Cast</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {movie.credits.cast.slice(0, 12).map((actor) => (
                    <div key={actor.id} className="text-center">
                      <div className="relative w-full aspect-[2/3] rounded-lg overflow-hidden mb-2 bg-gray-800">
                        {actor.profile_path ? (
                          <Image
                            src={getImageUrl(actor.profile_path)}
                            alt={actor.name}
                            fill
                            className="object-cover"
                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-500">
                            No Photo
                          </div>
                        )}
                      </div>
                      <p className="text-sm font-semibold text-white truncate">{actor.name}</p>
                      <p className="text-xs text-gray-400 truncate">{actor.character}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(movie.budget > 0 || movie.revenue > 0) && (
              <div className="grid grid-cols-2 gap-4 text-sm">
                {movie.budget > 0 && (
                  <div>
                    <span className="text-gray-400">Budget: </span>
                    <span className="text-white">
                      ${movie.budget.toLocaleString()}
                    </span>
                  </div>
                )}
                {movie.revenue > 0 && (
                  <div>
                    <span className="text-gray-400">Revenue: </span>
                    <span className="text-white">
                      ${movie.revenue.toLocaleString()}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

