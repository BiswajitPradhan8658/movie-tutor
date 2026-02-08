import { Link } from 'react-router-dom'
import { FaPlay, FaStar, FaClock, FaVideo } from 'react-icons/fa'
import './MovieCard.css'

const MovieCard = ({ movie }) => {
  // Destructure with default values
  const {
    image,
    title,
    year,
    genre,
    rating,
    duration,
    tutorialsCount,
    description,
    tags = [] // Default to empty array if not provided
  } = movie

  return (
    <div className="movie-card">
      <div className="movie-image">
        <img src={image} alt={title} />
        <div className="movie-overlay">
          <Link to={`/tutorials/${movie.id}`} className="play-btn">
            <FaPlay />
          </Link>
        </div>
        <div className="movie-rating">
          <FaStar />
          <span>{rating}</span>
        </div>
      </div>
      
      <div className="movie-content">
        <h3 className="movie-title">{title}</h3>
        <p className="movie-year">{year} • {genre}</p>
        
        <div className="movie-info">
          <div className="info-item">
            <FaClock />
            <span>{duration}</span>
          </div>
          <div className="info-item">
            <FaVideo />
            <span>{tutorialsCount} tutorials</span>
          </div>
        </div>
        
        <p className="movie-description">{description}</p>
        
        {tags.length > 0 && (
          <div className="movie-tags">
            {tags.map((tag, index) => (
              <span key={index} className="tag">{tag}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default MovieCard