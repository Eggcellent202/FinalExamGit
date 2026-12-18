import { Button } from "@/components/ui/button"
import { getMovies } from "@/lib/movies"
import { notFound } from "next/navigation"
import { Movie } from "@/types/movie"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TableIcon } from "lucide-react"
import Link from "next/link"

/* This is app/movies/[id]/page.tsx */

interface MovieDetailsPageProps {
  params: Promise<{ id: string }>
}

export default async function MovieDetailsPage({
  params,
}: MovieDetailsPageProps) {
  const { id } = await params

  const movies: Movie[] = await getMovies()
  const movie = movies.find((movie) => movie.id === id)

  if (!movie) {
    notFound()
  }

  return (
    <>
      <h1 className="my-4 text-3xl font-bold text-blue-500">Movie Details</h1>

      <Card className="max-w-md p-6">
        <CardHeader>
          <CardTitle className="text-3xl text-orange-500">
            {movie.movieTitle}
          </CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          <p>
            <span className="text-xl font-bold">ID:</span>
            <span className="ml-2 text-xl text-indigo-500 italic">
              {movie.id}
            </span>
          </p>

          <p>
            <span className="text-xl font-bold">Genre:</span>
            <span className="ml-2 text-xl text-indigo-500 italic">
              {movie.filmGenre}
            </span>
          </p>

          <p>
            <span className="text-xl font-bold">Available:</span>
            <span className="ml-2 text-xl text-indigo-500 italic">
              {movie.available ? "Yes" : "No"}
            </span>
          </p>

          <p>
            <span className="text-xl font-bold">Featured:</span>
            <span className="ml-2 text-xl text-indigo-500 italic">
              {movie.featured ? "Yes" : "No"}
            </span>
          </p>

          <p>
            <span className="text-xl font-bold">Rating:</span>
            <span className="ml-2 text-xl text-indigo-500 italic">
              {movie.rating}
            </span>
          </p>

          <p>
            <span className="text-xl font-bold">Copies:</span>
            <span className="ml-2 text-xl text-indigo-500 italic">
              {movie.copies}
            </span>
          </p>
        </CardContent>
      </Card>

      <Link href="/movies">
        <Button className="mt-4">
          <TableIcon />
          List Movies
        </Button>
      </Link>
    </>
  )
}
