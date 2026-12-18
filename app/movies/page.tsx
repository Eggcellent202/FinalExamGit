import { Movie } from "@/types/movie"
import { getMovies } from "@/lib/movies"
import Link from "next/link"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent } from "@/components/ui/card"

/* This is app/movies/page.tsx */

export default async function MovieListPage() {
  const movies: Movie[] = await getMovies()

  return (
    <>
      <h1 className="my-4 text-3xl font-bold text-blue-500">Movie List</h1>

      <Card>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Movie Title</TableHead>
                <TableHead>Genre</TableHead>
                <TableHead>Available</TableHead>
                <TableHead>Featured</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Copies</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {movies.map((movie: Movie) => (
                <TableRow key={movie.id}>
                  <TableCell>{movie.id}</TableCell>
                  <TableCell className="font-medium">
                    <Link href={`/movies/${movie.id}`}>{movie.movieTitle}</Link>
                  </TableCell>
                  <TableCell>{movie.filmGenre}</TableCell>
                  <TableCell>{movie.available ? "Yes" : "No"}</TableCell>
                  <TableCell>{movie.featured ? "Yes" : "No"}</TableCell>
                  <TableCell>{movie.rating}</TableCell>
                  <TableCell>{movie.copies}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  )
}
