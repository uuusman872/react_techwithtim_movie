import "../css/Favourites.css"
import { useMovieContext } from "../contexts/MovieContext"
import MovieCard from "../components/MovieCard";

export function Favourite() {
    const { favorites } = useMovieContext();
    if (favorites) {
        return <>
            <div className="favorites">
                <h2>Your Favorites</h2>
                <div className="movies-grid">
                    {favorites.map((movie) => (
                        movie.title && <MovieCard movie={movie} key={movie.id} />
                    ))}
                </div>
            </div>
        </>
    }
    return <div className="favourite-empty">
        <h2>No Favourite Movies Yet</h2>
        <p>Start adding movies to your favourites and they will appear here</p>
    </div>
}