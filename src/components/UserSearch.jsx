import React, { useState } from 'react'

function UserSearch({ onSearch }) {
  const [username, setUsername] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (username.trim()) {
      onSearch(username.trim())
    }
  }

  // Easter egg: shake on triple-click
  const [clickCount, setClickCount] = useState(0)
  const [isShaking, setIsShaking] = useState(false)

  const handleTitleClick = () => {
    const newCount = clickCount + 1
    setClickCount(newCount)

    if (newCount === 3) {
      setIsShaking(true)
      setTimeout(() => {
        setIsShaking(false)
        setClickCount(0)
      }, 500)
    }

    setTimeout(() => setClickCount(0), 1000)
  }

  return (
    <div className="card">
      <h2
        className={`section-title ${isShaking ? 'shake' : ''}`}
        onClick={handleTitleClick}
        style={{ cursor: 'pointer' }}
      >
        🔍 Search for a GitHub User
      </h2>
      <p style={{ marginBottom: '20px', color: 'var(--zapier-gray)' }}>
        Enter a GitHub username to view their public gists
      </p>
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="e.g., octocat"
          className="input"
          autoFocus
        />
        <button
          type="submit"
          className="btn btn-primary"
          disabled={!username.trim()}
        >
          Search →
        </button>
      </form>
      <div style={{ marginTop: '24px', fontSize: '14px', color: 'var(--zapier-gray)' }}>
        💡 Tip: Try searching for "gaearon", "tj", or "sindresorhus"
      </div>
    </div>
  )
}

export default UserSearch
