import React from 'react'
import RecipeCard from './RecipeCard'

export default function RecipeList({ recipes }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
      {recipes.map(r => (
        <RecipeCard key={r.id} recipe={r} />
      ))}
    </div>
  )
}