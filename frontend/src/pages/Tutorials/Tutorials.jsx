import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import MovieDetail from '../../components/MovieDetail/MovieDetail'
import TutorialSection from '../../components/TutorialSection/TutorialSection'
import SearchBar from '../../components/SearchBar/SearchBar'
import { movies } from '../../data/movies'
import './Tutorials.css'

const Tutorials = () => {
  const { movieId } = useParams()
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [allMovies, setAllMovies] = useState(movies)

  useEffect(() => {
    if (movieId) {
      const movie = movies.find(m => m.id === parseInt(movieId))
      setSelectedMovie(movie || movies[0])
    } else {
      setSelectedMovie(movies[0])
    }
  }, [movieId])

  const handleSearch = (query) => {
    setSearchQuery(query)
    if (query) {
      const filtered = movies.filter(movie =>
        movie.title.toLowerCase().includes(query.toLowerCase()) ||
        movie.genre.toLowerCase().includes(query.toLowerCase()) ||
        movie.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
      )
      setAllMovies(filtered)
      if (filtered.length > 0) {
        setSelectedMovie(filtered[0])
      }
    } else {
      setAllMovies(movies)
      setSelectedMovie(movies[0])
    }
  }

  return (
    <div className="tutorials-page">
      <div className="page-header">
        <h1 className="page-title">Movie Tutorials</h1>
        <p className="page-subtitle">
          Learn filmmaking techniques from your favorite movies
        </p>
        <div className="header-search">
          <SearchBar 
            onSearch={handleSearch}
            placeholder="Search movies, techniques, or tutorials..."
          />
        </div>
      </div>

      <div className="tutorials-content">
        {selectedMovie ? (
          <>
            <MovieDetail movie={selectedMovie} />
            <TutorialSection 
              tutorials={selectedMovie.tutorials}
              movieTitle={selectedMovie.title}
            />
          </>
        ) : (
          <div className="no-results">
            <h3>No movies found</h3>
            <p>Try a different search term</p>
          </div>
        )}

        {allMovies.length > 1 && (
          <div className="more-movies">
            <h2 className="section-title">More Movies to Explore</h2>
            <div className="movies-list">
              {allMovies
                .filter(movie => movie.id !== selectedMovie?.id)
                .map(movie => (
                  <div 
                    key={movie.id} 
                    className="movie-preview"
                    onClick={() => setSelectedMovie(movie)}
                  >
                    <img src={movie.image} alt={movie.title} />
                    <div className="preview-content">
                      <h4>{movie.title}</h4>
                      <p>{movie.year} • {movie.genre}</p>
                      <div className="preview-rating">
                        <span>★ {movie.rating}</span>
                        <span>{movie.tutorialsCount} tutorials</span>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Tutorials