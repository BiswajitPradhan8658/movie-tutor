import { useState } from 'react'
import { Link } from 'react-router-dom'
import MovieCard from '../../components/MovieCard/MovieCard'
import SearchBar from '../../components/SearchBar/SearchBar'
import { movies, featuredMovies } from '../../data/movies'
import { FaFire, FaStar, FaRocket } from 'react-icons/fa'
import './Home.css'

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredMovies = searchQuery
    ? movies.filter(movie =>
        movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        movie.genre.toLowerCase().includes(searchQuery.toLowerCase()) ||
        movie.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : movies

  const handleSearch = (query) => {
    setSearchQuery(query)
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Learn Movie Magic</h1>
          <p className="hero-subtitle">
            Master the art of filmmaking with step-by-step tutorials on VFX, 
            cinematography, sound design, and more from your favorite movies.
          </p>
          <div className="hero-search">
            <SearchBar 
              onSearch={handleSearch}
              placeholder="Search for movie tutorials..."
            />
          </div>
          <div className="hero-stats">
            <div className="stat">
              <FaFire className="stat-icon" />
              <div>
                <h3>150+</h3>
                <p>Movie Tutorials</p>
              </div>
            </div>
            <div className="stat">
              <FaStar className="stat-icon" />
              <div>
                <h3>4.8</h3>
                <p>Average Rating</p>
              </div>
            </div>
            <div className="stat">
              <FaRocket className="stat-icon" />
              <div>
                <h3>24/7</h3>
                <p>New Content</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tutorials */}
      <section className="section">
        <h2 className="section-title">Featured Tutorials</h2>
        <div className="movies-grid">
          {filteredMovies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      {/* Popular Movies */}
      <section className="section">
        <h2 className="section-title">Popular Movies</h2>
        <div className="movies-grid">
          {featuredMovies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <h2 className="section-title">Browse by Category</h2>
        <div className="categories-grid">
          {[
            { name: 'Visual Effects', count: 45, color: '#e94560' },
            { name: 'Cinematography', count: 32, color: '#0f3460' },
            { name: 'Sound Design', count: 28, color: '#16213e' },
            { name: 'Screenwriting', count: 25, color: '#1a1a2e' },
            { name: 'Editing', count: 38, color: '#e94560' },
            { name: 'Directing', count: 22, color: '#0f3460' },
          ].map((category, index) => (
            <Link 
              key={index} 
              to={`/tutorials?category=${category.name.toLowerCase()}`}
              className="category-card"
              style={{ '--category-color': category.color }}
            >
              <h3 className="category-name">{category.name}</h3>
              <p className="category-count">{category.count} Tutorials</p>
              <div className="category-overlay"></div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Create Movie Magic?</h2>
          <p>Join thousands of filmmakers and learn from the best movies ever made.</p>
          <Link to="/tutorials" className="btn btn-primary cta-btn">
            Start Learning Now
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home