import Image from "next/image";
import Link from "next/link";
import type { Movie } from "@/src/shared/types/movie";
import { formatDate, formatRating, getImageUrl } from "@/src/shared/lib/utils";

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <Link
      href={`/movies/${movie.id}`}
      className="group relative block h-full rounded-lg overflow-hidden bg-gray-800 hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-xl"
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-gray-700">
        <Image
          src={getImageUrl(movie.poster_path)}
          alt={movie.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = getImageUrl(null);
          }}
        />
        <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-sm font-semibold">
          {formatRating(movie.vote_average)}
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg text-white mb-2 line-clamp-2 group-hover:text-yellow-400 transition-colors">
          {movie.title}
        </h3>
        <p className="text-gray-400 text-sm mb-2">{formatDate(movie.release_date)}</p>
        <p className="text-gray-300 text-sm line-clamp-3">{movie.overview}</p>
      </div>
    </Link>
  );
}
