import { FaStar, FaClock, FaVideo, FaImdb, FaPlay } from 'react-icons/fa'
import './MovieDetail.css'

const MovieDetail = ({ movie }) => {
  return (
    <div className="movie-detail">
      <div className="detail-header">
        <div className="detail-poster">
          <img src={movie.image} alt={movie.title} />
          <button className="watch-trailer-btn btn btn-primary">
            <FaPlay /> Watch Trailer
          </button>
        </div>
        
        <div className="detail-info">
          <h1 className="detail-title">{movie.title} ({movie.year})</h1>
          
          <div className="detail-meta">
            <div className="meta-item">
              <FaStar />
              <span className="rating">{movie.rating}/10</span>
              <span className="meta-label">IMDb</span>
            </div>
            <div className="meta-item">
              <FaClock />
              <span>{movie.duration}</span>
            </div>
            <div className="meta-item">
              <FaVideo />
              <span>{movie.tutorialsCount} Tutorials</span>
            </div>
          </div>
          
          <div className="detail-genres">
            {movie.genre.split(', ').map((genre, index) => (
              <span key={index} className="genre-tag">{genre}</span>
            ))}
          </div>
          
          <p className="detail-plot">{movie.plot}</p>
          
          <div className="detail-cast">
            <h3>Cast</h3>
            <div className="cast-list">
              {movie.cast.map((actor, index) => (
                <div key={index} className="cast-item">
                  <div className="cast-avatar">{actor.charAt(0)}</div>
                  <span className="cast-name">{actor}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="detail-director">
            <strong>Director:</strong> {movie.director}
          </div>
        </div>
      </div>
      
      <div className="detail-stats">
        <div className="stat">
          <div className="stat-value">{movie.tutorialsCount}</div>
          <div className="stat-label">Tutorials Available</div>
        </div>
        <div className="stat">
          <div className="stat-value">{movie.rating}</div>
          <div className="stat-label">IMDb Rating</div>
        </div>
        <div className="stat">
          <div className="stat-value">{movie.year}</div>
          <div className="stat-label">Release Year</div>
        </div>
      </div>
    </div>
  )
}

export default MovieDetail