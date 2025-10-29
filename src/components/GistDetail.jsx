import React, { useState, useEffect } from 'react'
import { useFavorites } from '../context/FavoritesContext'
import confetti from 'canvas-confetti'

function GistDetail({ gistId, username }) {
  const [gist, setGist] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [expandedFiles, setExpandedFiles] = useState({})
  const { isFavorite, toggleFavorite } = useFavorites()

  useEffect(() => {
    const fetchGist = async () => {
      setLoading(true)
      setError(null)

      try {
        const response = await fetch(
          `https://zapier-frontend-test-app.vercel.zapier-deployment.com/api/github/gists/${gistId}`
        )

        if (!response.ok) {
          throw new Error(`Failed to fetch gist: ${response.status}`)
        }

        const data = await response.json()
        setGist(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    if (gistId) {
      fetchGist()
    }
  }, [gistId])

  const toggleFileExpansion = (filename) => {
    setExpandedFiles(prev => ({
      ...prev,
      [filename]: !prev[filename]
    }))
  }

  // Create unique file key for favorites: username-gistId-filename
  const getFileKey = (filename) => `${username}-${gistId}-${filename}`

  const handleToggleFavorite = (fileKey, event) => {
    const wasFavorite = isFavorite(fileKey)
    toggleFavorite(fileKey)

    // Fire confetti when favoriting!
    if (!wasFavorite) {
      const rect = event.target.getBoundingClientRect()
      const x = (rect.left + rect.width / 2) / window.innerWidth
      const y = (rect.top + rect.height / 2) / window.innerHeight

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { x, y },
        colors: ['#FF4A00', '#FF6B2C', '#FFC107', '#4CAF50'],
        startVelocity: 30,
        gravity: 0.8,
        scalar: 1.2,
        ticks: 200
      })
    }
  }

  if (loading) {
    return (
      <div className="card">
        <div className="loading">
          <span className="spinner"></span>
          Loading gist details...
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="card">
        <div className="error">
          <strong>Error:</strong> {error}
        </div>
      </div>
    )
  }

  if (!gist) {
    return (
      <div className="card">
        <p>No gist found</p>
      </div>
    )
  }

  const files = Object.values(gist.files)

  return (
    <div>
      <div className="card" style={{ marginBottom: '24px' }}>
        <h2 className="section-title">
          {gist.description || '(No description)'}
        </h2>
        <div className="gist-meta">
          <div className="gist-meta-item">
            📅 Created: {new Date(gist.created_at).toLocaleDateString()}
          </div>
          <div className="gist-meta-item">
            🕐 {new Date(gist.created_at).toLocaleTimeString()}
          </div>
          <div className="gist-meta-item">
            🆔 {gist.id}
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '16px' }}>
        <h3 style={{ margin: '0 0 8px 0' }}>
          📁 Files ({files.length})
        </h3>
        <p style={{ margin: 0, fontSize: '14px', color: 'var(--zapier-gray)' }}>
          Click on a file to expand and view its contents
        </p>
      </div>

      {files.map((file) => {
        const fileKey = getFileKey(file.filename)
        const isExpanded = expandedFiles[file.filename]
        const favorite = isFavorite(fileKey)

        return (
          <div
            key={file.filename}
            className={`file-card ${favorite ? 'favorited' : ''}`}
          >
            <div className="file-header">
              <h4 className="file-name">{file.filename}</h4>
              <div className="file-actions">
                <button
                  onClick={(e) => handleToggleFavorite(fileKey, e)}
                  className={`btn ${favorite ? 'btn-primary' : 'btn-secondary'}`}
                  style={{
                    minWidth: '120px'
                  }}
                >
                  {favorite ? '★ Favorited' : '☆ Favorite'}
                </button>
                <button
                  onClick={() => toggleFileExpansion(file.filename)}
                  className="btn btn-ghost"
                >
                  {isExpanded ? '▼ Hide' : '▶ Show'}
                </button>
              </div>
            </div>

            <div className="gist-meta">
              <div className="gist-meta-item">
                📄 {file.type || 'text/plain'}
              </div>
              <div className="gist-meta-item">
                📊 {file.size} bytes
              </div>
              <div className="gist-meta-item">
                💬 {file.language || 'N/A'}
              </div>
            </div>

            {isExpanded && (
              <div style={{ marginTop: '16px' }}>
                <pre className="code-block">
                  <code>{file.content}</code>
                </pre>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default GistDetail
