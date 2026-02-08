import { Link, NavLink } from 'react-router-dom'
import { FaFilm, FaPlayCircle, FaSearch, FaUser } from 'react-icons/fa'
import './Header.css'

const Header = () => {
  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo">
          <Link to="/" className="logo-link">
            <FaFilm className="logo-icon" />
            <span>MovieTutor</span>
          </Link>
        </div>

        <nav className="nav">
          <ul className="nav-list">
            <li>
              <NavLink 
                to="/" 
                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
              >
                <FaPlayCircle />
                <span>Home</span>
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/tutorials" 
                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
              >
                <FaSearch />
                <span>Tutorials</span>
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="user-actions">
          <button className="user-btn">
            <FaUser />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header