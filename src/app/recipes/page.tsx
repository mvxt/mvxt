'use client'

import { Fragment, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

import AppLink from '@/components/AppLink';
import { recipeTitleMatches, recipes } from '@/lib/recipes';

export default function RecipesPage() {
  const [query, setQuery] = useState('');

  if (recipes.length === 0) {
    return (
      <p><b>No recipes yet.</b> This section is empty for now.</p>
    );
  }

  const visibleRecipes = recipes.filter((recipe) =>
    recipeTitleMatches(recipe.title, query)
  );

  return (
    <Fragment>
      <div className="recipe-search">
        <label className="visually-hidden" htmlFor="recipe-search">Search recipes</label>
        <FontAwesomeIcon
          icon={faMagnifyingGlass}
          className="recipe-search-icon"
          aria-hidden="true"
        />
        <input
          id="recipe-search"
          className="recipe-search-input"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search recipes"
        />
      </div>
      {visibleRecipes.length === 0 ? (
        <p className="recipe-search-empty">No recipes match that search.</p>
      ) : null}
      {visibleRecipes.map((recipe) => (
        <AppLink
          key={recipe.slug}
          href={`/recipes/${recipe.slug}/`}
          className="clickable-card w-1/3 p-2 hover:border hover:border-gray-200 hover:shadow-lg"
        >
          <picture>
            <img
              alt={recipe.title}
              className="object-center p-2 rounded-lg"
              src={recipe.thumb}
            />
          </picture>
          <span className="recipe-card-title">{recipe.title}</span>
        </AppLink>
      ))}
    </Fragment>
  );
}
