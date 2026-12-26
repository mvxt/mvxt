'use client'

import { Fragment, useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

import AppLink from '@/components/AppLink';
import {
  recipeCourses,
  recipeDiets,
  recipeMatchesFilters,
  recipeProteins,
  recipeTitleMatches,
  recipes,
  type RecipeCourse,
  type RecipeDiet,
  type RecipeFilters,
  type RecipeProtein,
} from '@/lib/recipes';

const emptyFilters: RecipeFilters = {
  protein: [],
  course: [],
  diet: [],
};

type FilterName = 'Protein' | 'Course' | 'Diet';

function toggleValue<T extends string>(values: T[], value: T): T[] {
  return values.includes(value)
    ? values.filter((item) => item !== value)
    : [...values, value];
}

function FilterDropdown<T extends string>({
  label,
  options,
  selected,
  open,
  onOpenChange,
  onToggle,
}: {
  label: FilterName;
  options: readonly T[];
  selected: T[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onToggle: (value: T) => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = `recipe-filter-${label.toLowerCase()}`;

  useEffect(() => {
    if (!open) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        onOpenChange(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onOpenChange(false);
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onOpenChange]);

  return (
    <div className="recipe-filter-dropdown" ref={rootRef}>
      <button
        type="button"
        className="recipe-filter-pill"
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="true"
        onClick={() => onOpenChange(!open)}
      >
        <span>{label}</span>
        {selected.length > 0 ? (
          <span className="recipe-filter-count">{selected.length}</span>
        ) : null}
        <FontAwesomeIcon
          icon={faChevronDown}
          className="recipe-filter-chevron"
          aria-hidden="true"
        />
      </button>
      {open ? (
        <div
          id={menuId}
          className="recipe-filter-menu"
          role="group"
          aria-label={label}
        >
          {options.map((option) => (
            <label key={option} className="recipe-filter-choice">
              <input
                type="checkbox"
                checked={selected.includes(option)}
                onChange={() => onToggle(option)}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default function RecipesPage() {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<RecipeFilters>(emptyFilters);
  const [openFilter, setOpenFilter] = useState<FilterName | null>(null);

  if (recipes.length === 0) {
    return (
      <p><b>No recipes yet.</b> This section is empty for now.</p>
    );
  }

  const visibleRecipes = recipes.filter((recipe) =>
    recipeTitleMatches(recipe.title, query) && recipeMatchesFilters(recipe, filters)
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
      <div className="recipe-filters">
        <FilterDropdown
          label="Protein"
          options={recipeProteins}
          selected={filters.protein}
          open={openFilter === 'Protein'}
          onOpenChange={(open) => setOpenFilter(open ? 'Protein' : null)}
          onToggle={(value: RecipeProtein) =>
            setFilters((current) => ({
              ...current,
              protein: toggleValue(current.protein, value),
            }))
          }
        />
        <FilterDropdown
          label="Course"
          options={recipeCourses}
          selected={filters.course}
          open={openFilter === 'Course'}
          onOpenChange={(open) => setOpenFilter(open ? 'Course' : null)}
          onToggle={(value: RecipeCourse) =>
            setFilters((current) => ({
              ...current,
              course: toggleValue(current.course, value),
            }))
          }
        />
        <FilterDropdown
          label="Diet"
          options={recipeDiets}
          selected={filters.diet}
          open={openFilter === 'Diet'}
          onOpenChange={(open) => setOpenFilter(open ? 'Diet' : null)}
          onToggle={(value: RecipeDiet) =>
            setFilters((current) => ({
              ...current,
              diet: toggleValue(current.diet, value),
            }))
          }
        />
      </div>
      {visibleRecipes.length === 0 ? (
        <p className="recipe-search-empty">No recipes match.</p>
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
