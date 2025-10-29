import React, { useState, useEffect } from 'react'

function GistList({ username, onGistSelect }) {
  const [gists, setGists] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchGists = async () => {
      setLoading(true)
      setError(null)

      try {
        const response = await fetch(
          `https://zapier-frontend-test-app.vercel.zapier-deployment.com/api/github/users/${username}/gists`
        )

        if (!response.ok) {
          throw new Error(`Failed to fetch gists: ${response.status}`)
        }

        const data = await response.json()
        setGists(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    if (username) {
      fetchGists()
    }
  }, [username])

  if (loading) {
    return (
      <div className="card">
        <div className="loading">
          <span className="spinner"></span>
          Loading gists for {username}...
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

  if (gists.length === 0) {
    return (
      <div className="card">
        <h2 className="section-title">No Gists Found</h2>
        <p>No public gists found for <strong>{username}</strong></p>
        <p style={{ color: 'var(--zapier-gray)', marginTop: '12px' }}>
          This user might not have any public gists yet.
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="card" style={{ marginBottom: '24px' }}>
        <h2 className="section-title">📚 Public Gists for {username}</h2>
        <p style={{ color: 'var(--zapier-gray)' }}>
          Found <strong>{gists.length}</strong> gist{gists.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div>
        {gists.map((gist, index) => (
          <div
            key={gist.id}
            className="gist-card"
            onClick={() => onGistSelect(gist.id)}
            style={{
              animationDelay: `${index * 0.05}s`
            }}
          >
            <h3>
              {gist.description || '(No description)'}
            </h3>
            <div className="gist-meta">
              <div className="gist-meta-item">
                📅 {new Date(gist.created_at).toLocaleDateString()}
              </div>
              <div className="gist-meta-item">
                🕐 {new Date(gist.created_at).toLocaleTimeString()}
              </div>
              <div className="gist-meta-item">
                📁 {Object.keys(gist.files).length} file{Object.keys(gist.files).length !== 1 ? 's' : ''}
              </div>
            </div>
            <div style={{
              marginTop: '12px',
              fontSize: '12px',
              color: 'var(--zapier-gray)',
              fontFamily: 'monospace'
            }}>
              ID: {gist.id}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default GistList
