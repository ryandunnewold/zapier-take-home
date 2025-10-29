import React, { useState, useEffect } from 'react'
import UserSearch from './components/UserSearch'
import GistList from './components/GistList'
import GistDetail from './components/GistDetail'
import { FavoritesProvider } from './context/FavoritesContext'

function App() {
  // State for managing current view and navigation
  const [view, setView] = useState('search') // 'search', 'list', 'detail', 'battle'
  const [currentUsername, setCurrentUsername] = useState('')
  const [currentGistId, setCurrentGistId] = useState('')
  const [discoMode, setDiscoMode] = useState(false)

  // Konami code Easter egg
  useEffect(() => {
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']
    let konamiIndex = 0

    const handleKeyDown = (e) => {
      if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++
        if (konamiIndex === konamiCode.length) {
          setDiscoMode(!discoMode)
          konamiIndex = 0
          alert('🕺 DISCO MODE ' + (!discoMode ? 'ACTIVATED' : 'DEACTIVATED') + '! 🕺')
        }
      } else {
        konamiIndex = 0
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [discoMode])

  const handleUserSearch = (username) => {
    setCurrentUsername(username)
    setView('list')
  }

  const handleGistSelect = (gistId) => {
    setCurrentGistId(gistId)
    setView('detail')
  }

  const handleBackToList = () => {
    setView('list')
  }

  const handleNewSearch = () => {
    setView('search')
    setCurrentUsername('')
    setCurrentGistId('')
  }

  const handleBattleMode = () => {
    setView('battle')
  }

  return (
    <FavoritesProvider>
      <div className={`app-container ${discoMode ? 'disco-mode' : ''}`}>
        <header className="app-header">
          <h1 className="app-title">
            <span className="zapier-logo">⚡</span>
            Gist Viewer
          </h1>
          {view !== 'search' && (
            <nav className="app-nav">
              <button onClick={handleNewSearch} className="btn btn-secondary">
                🔍 New Search
              </button>
              {view === 'detail' && (
                <button onClick={handleBackToList} className="btn btn-ghost">
                  ← Back to List
                </button>
              )}
              {view === 'list' && (
                <button onClick={handleBattleMode} className="btn btn-primary">
                  ⚔️ Battle Mode
                </button>
              )}
              {view === 'battle' && (
                <button onClick={handleBackToList} className="btn btn-ghost">
                  ← Back to List
                </button>
              )}
              {currentUsername && (
                <span className="current-user">
                  👤 {currentUsername}
                </span>
              )}
            </nav>
          )}
        </header>

        <main>
          {view === 'search' && <UserSearch onSearch={handleUserSearch} />}
          {view === 'list' && (
            <GistList
              username={currentUsername}
              onGistSelect={handleGistSelect}
            />
          )}
          {view === 'detail' && (
            <GistDetail
              gistId={currentGistId}
              username={currentUsername}
            />
          )}
          {view === 'battle' && (
            <BattleMode
              username={currentUsername}
              onGistSelect={handleGistSelect}
            />
          )}
        </main>
      </div>
    </FavoritesProvider>
  )
}

// Battle Mode Component - Compare two random gists!
function BattleMode({ username, onGistSelect }) {
  const [gists, setGists] = useState([])
  const [loading, setLoading] = useState(true)
  const [battleGists, setBattleGists] = useState([null, null])
  const [winner, setWinner] = useState(null)

  useEffect(() => {
    const fetchGists = async () => {
      setLoading(true)
      try {
        const response = await fetch(
          `https://zapier-frontend-test-app.vercel.zapier-deployment.com/api/github/users/${username}/gists`
        )
        if (!response.ok) throw new Error('Failed to fetch gists')
        const data = await response.json()
        setGists(data)

        // Pick two random gists
        if (data.length >= 2) {
          const shuffled = [...data].sort(() => 0.5 - Math.random())
          setBattleGists([shuffled[0], shuffled[1]])
        }
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    if (username) {
      fetchGists()
    }
  }, [username])

  const handleVote = (index) => {
    setWinner(index)
    setTimeout(() => {
      onGistSelect(battleGists[index].id)
    }, 1500)
  }

  const handleNewBattle = () => {
    if (gists.length >= 2) {
      const shuffled = [...gists].sort(() => 0.5 - Math.random())
      setBattleGists([shuffled[0], shuffled[1]])
      setWinner(null)
    }
  }

  if (loading) {
    return (
      <div className="card">
        <div className="loading">
          <span className="spinner"></span>
          Preparing battle...
        </div>
      </div>
    )
  }

  if (gists.length < 2) {
    return (
      <div className="card">
        <h2 className="section-title">⚔️ Gist Battle Arena</h2>
        <p>Not enough gists for a battle! User needs at least 2 public gists.</p>
      </div>
    )
  }

  return (
    <div className="card">
      <h2 className="section-title">⚔️ Gist Battle Arena</h2>
      <p style={{ marginBottom: '24px', color: 'var(--zapier-gray)' }}>
        Two gists enter, one gist wins! Click on your favorite to view it in detail.
      </p>

      <div className="battle-container">
        {battleGists.map((gist, index) => (
          <div
            key={gist.id}
            className={`battle-card ${winner === index ? 'bounce-in' : ''} ${winner !== null && winner !== index ? 'shake' : ''}`}
            onClick={() => handleVote(index)}
            style={{
              cursor: winner === null ? 'pointer' : 'default',
              opacity: winner !== null && winner !== index ? 0.5 : 1,
              borderColor: winner === index ? 'var(--zapier-success)' : 'var(--zapier-orange)'
            }}
          >
            {winner === index && (
              <div style={{
                position: 'absolute',
                top: '-15px',
                right: '-15px',
                background: 'var(--zapier-success)',
                color: 'white',
                borderRadius: '50%',
                width: '50px',
                height: '50px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                fontWeight: 'bold'
              }}>
                👑
              </div>
            )}
            <h3 style={{ marginTop: 0, color: 'var(--zapier-orange)' }}>
              Fighter #{index + 1}
            </h3>
            <h4 style={{ fontSize: '16px', marginBottom: '12px' }}>
              {gist.description || '(No description)'}
            </h4>
            <div className="gist-meta">
              <div className="gist-meta-item">📁 {Object.keys(gist.files).length} files</div>
              <div className="gist-meta-item">
                📅 {new Date(gist.created_at).toLocaleDateString()}
              </div>
            </div>
            {winner === null && (
              <div style={{ marginTop: '16px', fontSize: '14px', color: 'var(--zapier-gray)' }}>
                Click to choose this gist!
              </div>
            )}
            {winner === index && (
              <div style={{ marginTop: '16px', fontSize: '18px', fontWeight: 'bold', color: 'var(--zapier-success)' }}>
                🎉 WINNER! 🎉
              </div>
            )}
          </div>
        ))}
      </div>

      {winner === null && (
        <div className="battle-vs">VS</div>
      )}

      <div style={{ textAlign: 'center', marginTop: '24px' }}>
        <button onClick={handleNewBattle} className="btn btn-primary">
          🔄 New Battle
        </button>
      </div>
    </div>
  )
}

export default App
