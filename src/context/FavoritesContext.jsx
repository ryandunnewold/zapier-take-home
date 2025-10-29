import React, { createContext, useContext, useState, useEffect } from 'react'

const FavoritesContext = createContext()

export function FavoritesProvider({ children }) {
  // Initialize favorites from localStorage or empty set
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem('gist-favorites')
      return stored ? new Set(JSON.parse(stored)) : new Set()
    } catch {
      return new Set()
    }
  })

  // Persist favorites to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem('gist-favorites', JSON.stringify([...favorites]))
    } catch (err) {
      console.error('Failed to save favorites:', err)
    }
  }, [favorites])

  const isFavorite = (fileKey) => {
    return favorites.has(fileKey)
  }

  const toggleFavorite = (fileKey) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev)
      if (newFavorites.has(fileKey)) {
        newFavorites.delete(fileKey)
      } else {
        newFavorites.add(fileKey)
      }
      return newFavorites
    })
  }

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider')
  }
  return context
}
