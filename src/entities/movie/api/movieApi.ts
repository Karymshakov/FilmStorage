import { axiosInstance } from "@/src/shared/api/axios";
import type { MovieDetails, MoviesResponse } from "@/src/shared/types/movie";

export const movieApi = {
  getPopularMovies: async (page: number = 1): Promise<MoviesResponse> => {
    const { data } = await axiosInstance.get<MoviesResponse>("/movie/popular", {
      params: { page },
    });
    return data;
  },

  searchMovies: async (query: string, page: number = 1): Promise<MoviesResponse> => {
    const { data } = await axiosInstance.get<MoviesResponse>("/search/movie", {
      params: { query, page },
    });
    return data;
  },

  getMovieById: async (id: number): Promise<MovieDetails> => {
    const { data } = await axiosInstance.get<MovieDetails>(`/movie/${id}`, {
      params: {
        append_to_response: "credits",
      },
    });
    return data;
  },
};

