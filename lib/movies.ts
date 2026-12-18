import "server-only"
import type { Movie } from "@/types/movie"

const API_URL = "https://files.tetervak.com/exams/data/ten-movies.json"

export async function getMovies(): Promise<Movie[]> {
  const response = await fetch(API_URL, {
    cache: "no-store",
  })

  if (!response.ok) {
    throw new Error("Failed to fetch movies")
  }

  return response.json()
}