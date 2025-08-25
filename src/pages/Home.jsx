import { useState, useEffect } from "react"
import MovieCard from "../components/MovieCard"
import { getPopularMovies, searchMovies } from "../services/api"
import "../css/Home.css"

export function Home() {
    const [searchQuery, setSearchQuery] = useState("")
    const [movies, setMovies] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)
    useEffect(()=>{
        const loadPopularMovies = async ()=> {
            try {
                const popularMovies = await getPopularMovies()
                setMovies(popularMovies)
            }catch (e) {
                console.log(e)
                setError("Failed to load movies ...")
            }finally{
               setLoading(false) 
            }
        }
        loadPopularMovies()
    }, [])

    const handleSearch = async (e) => {
        e.preventDefault()
        if (!searchQuery.trim()) return
        if (loading) return
        setLoading(true)
        try{
            const searchResults = await searchMovies(searchQuery)
            setMovies(searchResults)
            setLoading(false)
            setError(null)
        }catch(err){
            setError(err)
            console.log("Failed to search movies")
        }finally{
            setLoading(false)
        }
        setSearchQuery("")
    }
    return (
        <>
            <div className="home">
                <form onSubmit={handleSearch} className="search-form">
                    <input type="text" placeholder="Search for movies..." className="search-input" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                    <button type="submit" className="search-button"> Search </button>
                </form>

                {error && <div className="error-message">{error}</div>}

                {loading ? (<div className="loading">Loading ... </div>): (
                    <div className="movies-grid">
                        {movies.map((movie) => (
                            movie.title.toLowerCase().startsWith(searchQuery) && <MovieCard movie={movie} key={movie.id} />
                        ))}
                    </div>
                )}
            </div>
        </>
    )
}