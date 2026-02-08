import { FaPlayCircle, FaDownload, FaBookmark, FaShare } from 'react-icons/fa'
import './TutorialSection.css'

const TutorialSection = ({ tutorials, movieTitle }) => {
  return (
    <div className="tutorial-section">
      <h2 className="section-title">
        Tutorials for {movieTitle}
      </h2>
      
      <div className="tutorial-grid">
        {tutorials.map((tutorial, index) => (
          <div key={index} className="tutorial-card">
            <div className="tutorial-header">
              <div className="tutorial-number">
                {String(index + 1).padStart(2, '0')}
              </div>
              <div className="tutorial-actions">
                <button className="action-btn" title="Bookmark">
                  <FaBookmark />
                </button>
                <button className="action-btn" title="Share">
                  <FaShare />
                </button>
              </div>
            </div>
            
            <div className="tutorial-content">
              <h3 className="tutorial-title">{tutorial.title}</h3>
              <p className="tutorial-description">{tutorial.description}</p>
              
              <div className="tutorial-meta">
                <span className="tutorial-duration">
                  <FaPlayCircle /> {tutorial.duration}
                </span>
                <span className="tutorial-level">
                  Level: <span className={`level ${tutorial.level}`}>{tutorial.level}</span>
                </span>
              </div>
              
              <div className="tutorial-tags">
                {tutorial.tags.map((tag, tagIndex) => (
                  <span key={tagIndex} className="tutorial-tag">{tag}</span>
                ))}
              </div>
            </div>
            
            <div className="tutorial-footer">
              <button className="btn btn-primary tutorial-play-btn">
                <FaPlayCircle /> Play Tutorial
              </button>
              <button className="btn btn-secondary tutorial-download-btn">
                <FaDownload /> Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TutorialSection